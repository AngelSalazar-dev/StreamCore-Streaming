package com.angelsalazar.streamcore;

import android.content.res.Configuration;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import androidx.core.view.WindowCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Must be registered before super.onCreate(): the bridge is built there.
        registerPlugin(ImmersiveModePlugin.class);

        super.onCreate(savedInstanceState);

        // Force fullscreen + hide status bar padding (barra gris fix).
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        getWindow().getAttributes().layoutInDisplayCutoutMode =
            WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        getWindow().setBackgroundDrawable(new ColorDrawable(Color.BLACK));
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        getWindow().getDecorView().setSystemUiVisibility(
            android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN
            | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        );
        getWindow().setStatusBarColor(Color.TRANSPARENT);

        // Force zero padding on decor to eliminate grey strip from SystemBars inset.
        getWindow().getDecorView().post(() -> {
            getWindow().getDecorView().setPadding(0, 0, 0, 0);
        });

        // Stop ad iframes from bouncing the user out to the system browser.
        getBridge().setWebViewClient(new SafeWebViewClient(getBridge()));
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        getWindow().getDecorView().post(new Runnable() {
            @Override
            public void run() {
                View decorView = getWindow().getDecorView();
                decorView.setPadding(0, 0, 0, 0);
            }
        });
    }
}
