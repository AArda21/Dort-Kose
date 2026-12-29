package com.partioyunu.kapiyikir;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
public class Oyun extends Activity {
  private WebView w;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    w = new WebView(this);
    w.setBackgroundColor(0xFF2C9FE6);
    w.setOverScrollMode(View.OVER_SCROLL_NEVER);
    w.setHapticFeedbackEnabled(false);
    w.setLongClickable(false);
    WebSettings s = w.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100);
    s.setAllowContentAccess(false);
    setContentView(w);
    tamEkran();
    android.app.ActivityManager a = (android.app.ActivityManager) getSystemService(ACTIVITY_SERVICE);
    android.app.ActivityManager.MemoryInfo m = new android.app.ActivityManager.MemoryInfo();
    a.getMemoryInfo(m);
    boolean hafif = a.isLowRamDevice() || m.totalMem < 3000000000L;
    w.loadUrl("file:///android_asset/index.html" + (hafif ? "#sd" : ""));
  }
  private void tamEkran() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
      if (c != null) {
        c.hide(WindowInsets.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
      }
    } else {
      getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) tamEkran(); }
  @Override protected void onPause() { w.onPause(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); w.onResume(); }
  @Override protected void onDestroy() { w.destroy(); super.onDestroy(); }
}
