import UIKit
import react_native_splash_screen

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = (scene as? UIWindowScene) else { return }

    let appDelegate = UIApplication.shared.delegate as! AppDelegate

    let newWindow = UIWindow(windowScene: windowScene)
    self.window = newWindow
    appDelegate.window = newWindow

    appDelegate.reactNativeFactory?.startReactNative(
      withModuleName: "Vibe",
      in: newWindow,
      launchOptions: nil
    )

    RNSplashScreen.show()
  }
}
