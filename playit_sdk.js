function SDK() {

  this.AdBefore = 10;
  this.AdBetween = 60;
  this.lastAdCall = Date.now() - (this.AdBetween-this.AdBefore) * 1000;
  this.hasRewardedAd = false;

  var self = this;
  this.lastProgress = 0;
  this.assetLoader = {
    onProgress: function(progress) {
      console.log(progress);
      let num = Math.floor(progress * 100);
      if (num > self.lastProgress) {
        self.callJavaWithoutCallback('onProgress', {'progress': num});
        self.lastProgress = num;
      }
    },
    onComplete: function() {
      console.log('onComplete');
      self.lastAdCall = Date.now() - (self.AdBetween-self.AdBefore) * 1000;
    },
  };

  /**
   * preloadRewarded
   * Preload a rewarded ad. By default we preload interstitials.
   * The developer can use this method to check for rewarded ads availability.
   * We have to do this due to low fill rate of rewarded ads.
   * This way the developer can decide whether to show a rewarded ads button within their game.
   * @param {String} adType
   * @return {Promise<any>}
   * @public
   */
  this.preloadAd = function() {
    if (this.hasRewardedAd) {
      let interval = setInterval(function() {
        if (window.WebViewJavascriptBridge) {
          clearInterval(interval);
          self.callJavaWithoutCallback('prepareReward');
        }
      }, 1000);
    }
    return Promise.resolve();
  };

  this.showAd = function() {
    return this.showInterstitialAd();
  }

  this.showInterstitialAd = function() {
    return new Promise((resolve, reject) => {
      if (self.lastAdCall + this.AdBetween * 1000 > Date.now()) {
        console.log('skip InterstitialAd');
        resolve();
        return;
      }
      self.callJava('hasInterstitial').then(result => {
        let {hasAd} = JSON.parse(result);
        if (hasAd) {
          window.pauseMyGame && window.pauseMyGame();
          self.callJava('showInterstitial').then(result1 => {
            let {suc, close} = JSON.parse(result1);
            if (suc) self.lastAdCall = Date.now();
            window.resumeMyGame && window.resumeMyGame();
            resolve();
          });
        } else {
          resolve();
        }
      }).catch(err => {
        resolve();
      });
    });
  };

  this.showRewardedAd = function(name = '') {
    self.callJavaWithoutCallback('adsClicked');
    return new Promise((resolve, reject) => {
      self.callJava('hasRewardAd').then(result => {
        let {hasAd} = JSON.parse(result);
        if (hasAd) {
          window.pauseMyGame && window.pauseMyGame();
          self.callJava('showReward').then(result1 => {
            let {suc, close, reward} = JSON.parse(result1);
            window.resumeMyGame && window.resumeMyGame();
            if (suc) {
              self.lastAdCall = Date.now();
              if (reward) {
                resolve();
              } else {
                reject('dismissed');
              }
            } else {
              reject('unknown error');
            }
            self.callJavaWithoutCallback('prepareReward');
          });
        } else {
          reject('is not available');
          self.callJavaWithoutCallback('prepareReward');
        }
      }).catch(err => {
        reject('is not setup');
      });
    });
  };

  this.showBanner = function() {
  };

  this.hideBanner = function() {
  };

  this.callJava = function(handlerName, data = {}) {
    return new Promise((resolve, reject) => {
      if (window.WebViewJavascriptBridge) {
        window.WebViewJavascriptBridge.callHandler(handlerName, data,
            function responseCallback(responseData) {
              console.log('JS received response:', responseData);
              resolve(responseData);
            });
      } else {
        reject();
      }
    });
  };

  this.callJavaWithoutCallback = function(handlerName, data = {}) {
    if (window.WebViewJavascriptBridge) {
      window.WebViewJavascriptBridge.callHandler(handlerName, data, function() {
      });
    }
  };
}

class WKWebViewBridge {
  constructor() {
    this.promises = {};
  }
  static get instance() {
    if (!this._instance) {
      this._instance = new WKWebViewBridge();
    }
    return this._instance;
  }
  send(action, data = {}) {
    const currentCallbackId = action;
    const payload = {
      action: action,
      data: data,
      callbackId: currentCallbackId
    };
    data.callbackId = action;
    try {
      // @ts-ignore
      window.webkit.messageHandlers.nativeCallback.postMessage(JSON.stringify(payload));
    }
    catch (error) {
      console.error("js call wkwebview error: ", error);
    }
    return new Promise((resolve, reject) => {
      this.promises[currentCallbackId] = { resolve, reject };
    });
  }
  jsCallback(callbackId, responseData, isError = false) {
    const promise = this.promises[callbackId];
    console.info("jscallback: ", callbackId, responseData, isError);
    if (promise) {
      if (isError) {
        promise.reject(responseData);
      }
      else {
        promise.resolve(responseData);
      }
      delete this.promises[callbackId];
    }
  }
}
window.WebViewBridge = WKWebViewBridge.instance;
function SDK1() {

  this.AdBefore = 10;
  this.AdBetween = 60;
  this.lastAdCall = Date.now() - (this.AdBetween-this.AdBefore) * 1000;
  this.hasRewardedAd = false;

  var self = this;
  this.lastProgress = 0;
  this.assetLoader = {
    onProgress: function(progress) {
      let num = Math.floor(progress * 100);
      if (num > self.lastProgress) {
        WKWebViewBridge.instance.send('onProgress', { progress: num });
        self.lastProgress = num;
      }
    },
    onComplete: function() {
      console.log('onComplete');
      self.lastAdCall = Date.now() - (self.AdBetween-self.AdBefore) * 1000;
    },
  };

  /**
   * preloadRewarded
   * Preload a rewarded ad. By default we preload interstitials.
   * The developer can use this method to check for rewarded ads availability.
   * We have to do this due to low fill rate of rewarded ads.
   * This way the developer can decide whether to show a rewarded ads button within their game.
   * @param {String} adType
   * @return {Promise<any>}
   * @public
   */
  this.preloadAd = function() {
    if (this.hasRewardedAd) {
      let interval = setInterval(function() {
        if (window.webkit && window.webkit.messageHandlers) {
          clearInterval(interval);
          WKWebViewBridge.instance.send('prepareReward');
        }
      }, 1000);
    }
    return Promise.resolve();
  };

  this.showAd = function() {
    return this.showInterstitialAd();
  }

  this.showInterstitialAd = function() {
    return new Promise((resolve, reject) => {
      if (self.lastAdCall + this.AdBetween * 1000 > Date.now()) {
        console.log('skip InterstitialAd');
        resolve();
        return;
      }

      WKWebViewBridge.instance.send('hasInterstitial').then(result => {
        // let {hasAd} = JSON.parse(result);
        let {hasAd} = result;
        if (hasAd) {
          window.pauseMyGame && window.pauseMyGame();
          WKWebViewBridge.instance.send('showInterstitial').then(result1 => {
            let {suc, close} = result1;
            // let {suc, close} = JSON.parse(result1);
            if (suc) self.lastAdCall = Date.now();
            window.resumeMyGame && window.resumeMyGame();
            resolve();
          });
        } else {
          resolve();
        }
      }).catch(err => {
        resolve();
      });
    });
  };

  this.showRewardedAd = function(name = '') {
    // self.callJavaWithoutCallback('adsClicked');
    return new Promise((resolve, reject) => {
      WKWebViewBridge.instance.send('hasRewardAd').then(result => {
        let {hasAd} = result;
        // let {hasAd} = JSON.parse(result);
        if (hasAd) {
          window.pauseMyGame && window.pauseMyGame();
          WKWebViewBridge.instance.send('showReward').then(result1 => {
            let {suc, close, reward} = result1;
            // let {suc, close, reward} = JSON.parse(result1);
            window.resumeMyGame && window.resumeMyGame();
            if (suc) {
              self.lastAdCall = Date.now();
              if (reward) {
                resolve();
              } else {
                reject('dismissed');
              }
            } else {
              reject('unknown error');
            }
            WKWebViewBridge.instance.send('prepareReward');
          });
        } else {
          reject('is not available');
          WKWebViewBridge.instance.send('prepareReward');
        }
      }).catch(err => {
        reject('is not setup');
      });
    });
  };

  this.showBanner = function() {
  };

  this.hideBanner = function() {
  };

}

function getDeviceType() {
  // @ts-ignore
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  // Windows Phone must come first because its UA also contains "Android"
  if (/windows phone/i.test(userAgent)) {
    return "Windows Phone";
  }
  if (/android/i.test(userAgent)) {
    return "Android";
  }
  // iOS detection from: http://stackoverflow.com/a/9039885/177710
  if (/iPad|iPhone|iPod/.test(userAgent)) {
    return "iOS";
  }
  return "Unknown";
}
function isDeviceAndroid() {
  return getDeviceType() === "Android";
}
function isDeviceIos() {
  return getDeviceType() === "iOS";
}
const deviceType = getDeviceType();
console.log(`Current device is: ${deviceType}`);

window.gdsdk = isDeviceIos()? new SDK1():new SDK();
gdsdk.preloadAd();
