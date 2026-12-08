package com.hukum.oyun;

import android.app.Activity;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

/**
 * Oyunla Google Play arasındaki köprü. Oyun (JavaScript) şunları çağırır:
 *   HukumNative.buy("urun_kimligi")   → satın alma ekranı açılır, sonuç window.__hkPurchase(kimlik, true/false) ile döner
 *   HukumNative.owned()              → sahip olunan ürünler, virgülle ayrılmış
 *   HukumNative.rewarded()           → ödüllü reklam, sonuç window.__hkRewarded(true/false) ile döner
 */
public class Store {
    // AdMob ödüllü reklam birimi. Şu an Google'ın TEST kimliği; yayından önce kendi kimliğinle değiştir.
    private static final String REWARDED_ID = "ca-app-pub-3940256099942544/5224354917";

    private final Activity act;
    private final WebView web;
    private final Set<String> owned = Collections.synchronizedSet(new HashSet<>());
    private BillingClient billing;
    private RewardedAd ad;

    Store(Activity act, WebView web) {
        this.act = act; this.web = web;
        billing = BillingClient.newBuilder(act)
            .setListener((res, purchases) -> {
                if (res.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null) for (Purchase p : purchases) handle(p);
                else if (lastBuy != null) { js("window.__hkPurchase && window.__hkPurchase('" + lastBuy + "', false)"); lastBuy = null; }
            })
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .build();
        billing.startConnection(new BillingClientStateListener() {
            @Override public void onBillingSetupFinished(BillingResult r) { if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) restore(); }
            @Override public void onBillingServiceDisconnected() { }
        });
        MobileAds.initialize(act, s -> loadAd());
    }

    private String lastBuy;

    private void js(String code) { act.runOnUiThread(() -> web.evaluateJavascript(code, null)); }

    private void restore() {
        billing.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(), (r, list) -> {
            for (Purchase p : list) handle(p);
            js("window.__hkOwned && window.__hkOwned('" + String.join(",", owned) + "')");
        });
    }

    private void handle(Purchase p) {
        if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        for (String id : p.getProducts()) { owned.add(id); js("window.__hkPurchase && window.__hkPurchase('" + id + "', true)"); }
        lastBuy = null;
        if (!p.isAcknowledged()) billing.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(), r -> { });
    }

    @JavascriptInterface public String owned() { return String.join(",", owned); }

    @JavascriptInterface public void buy(String id) {
        lastBuy = id;
        QueryProductDetailsParams q = QueryProductDetailsParams.newBuilder().setProductList(Collections.singletonList(
            QueryProductDetailsParams.Product.newBuilder().setProductId(id).setProductType(BillingClient.ProductType.INAPP).build())).build();
        billing.queryProductDetailsAsync(q, (r, details) -> {
            if (details == null || details.isEmpty()) { js("window.__hkPurchase && window.__hkPurchase('" + id + "', false)"); return; }
            ProductDetails d = details.get(0);
            BillingFlowParams f = BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(
                BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d).build())).build();
            act.runOnUiThread(() -> billing.launchBillingFlow(act, f));
        });
    }

    private void loadAd() {
        act.runOnUiThread(() -> RewardedAd.load(act, REWARDED_ID, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override public void onAdLoaded(RewardedAd a) { ad = a; }
            @Override public void onAdFailedToLoad(LoadAdError e) { ad = null; }
        }));
    }

    @JavascriptInterface public boolean adReady() { return ad != null; }

    @JavascriptInterface public void rewarded() {
        act.runOnUiThread(() -> {
            if (ad == null) { js("window.__hkRewarded && window.__hkRewarded(false)"); loadAd(); return; }
            final boolean[] got = { false };
            ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override public void onAdDismissedFullScreenContent() { js("window.__hkRewarded && window.__hkRewarded(" + got[0] + ")"); ad = null; loadAd(); }
            });
            ad.show(act, item -> got[0] = true);
        });
    }
}
