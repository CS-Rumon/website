
//<![CDATA[
  window.dataLayer = window.dataLayer || [];

//]]>



//<![CDATA[
      var container_env_param = "";
      (function(w,d,s,l,i) {
      w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});
      var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
      j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl+container_env_param;
      f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-W8KL5Q5');

//]]>



//<![CDATA[
      //function to fix height of iframe!
      var calcHeight = function() {
        var headerDimensions = $('.preview__header').height();
        $('.full-screen-preview__frame').height($(window).height() - headerDimensions);
      }

      $(document).ready(function() {
        calcHeight();
      });

      $(window).resize(function() {
        calcHeight();
      }).load(function() {
        calcHeight();
      });

//]]>



//<![CDATA[
      $(function(){viewloader.execute(Views);});

//]]>



//<![CDATA[
  (function() {
    function normalizeAttributeValue(value) {
      if (value === undefined || value === null) return undefined

      var normalizedValue

      if (Array.isArray(value)) {
        normalizedValue = normalizedValue || value
          .map(normalizeAttributeValue)
          .filter(Boolean)
          .join(', ')
      }

      normalizedValue = normalizedValue || value
        .toString()
        .toLowerCase()
        .trim()
        .replace(/&amp;/g, '&')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')

      if (normalizedValue === '') return undefined
      return normalizedValue
    }

    var pageAttributes = {
      app_name: normalizeAttributeValue('Marketplace'),
      app_env: normalizeAttributeValue('production'),
      app_version: normalizeAttributeValue('781c7abf98853d8aca6116e12b63ed08f9c760d1'),
      page_type: normalizeAttributeValue('item'),
      page_location: window.location.href,
      page_title: document.title,
      page_referrer: document.referrer,
      ga_param: normalizeAttributeValue(''),
      event_attributes: null,
      user_attributes: {
        user_id: normalizeAttributeValue(''),
        market_user_id: normalizeAttributeValue(''),
      }
    }
    dataLayer.push(pageAttributes)

    dataLayer.push({
      event: 'analytics_ready',
      event_attributes: {
        event_type: 'user',
        custom_timestamp: Date.now()
      }
    })
  })();

//]]>



//<![CDATA[

  trimGacUaCookies()
  trimGaSessionCookies()

  function trimGacUaCookies() {
    // Trim the list of gac cookies and only leave the most recent ones. This
    // prevents rejecting the request later on when the cookie size grows larger
    // than nginx buffers.
    let maxCookies = 15
    var gacCookies = []

    let cookies = document.cookie.split('; ')
    for (let i in cookies) {
      let [cookieName, cookieVal] = cookies[i].split('=', 2)
      if (cookieName.startsWith('_gac_UA')) {
        gacCookies.push([cookieName, cookieVal])
      }
    }

    if (gacCookies.length <= maxCookies){return
    }

    gacCookies.sort((a, b) => { return (a[1] > b[1] ? -1 : 1) })

    for (let i in gacCookies) {
      if (i < maxCookies) continue
      $.removeCookie(gacCookies[i][0], { path: '/', domain: '.' + window.location.host })
    }
  }

  function trimGaSessionCookies() {
    // Trim the list of ga session cookies and only leave the most recent ones. This
    // prevents rejecting the request later on when the cookie size grows larger
    // than nginx buffers.
    let maxCookies = 15
    var gaCookies = []
    // safelist our GA properties for production and staging
    const KEEPLIST = ['_ga_ZKBVC1X78F', '_ga_9Z72VQCKY0']

    let cookies = document.cookie.split('; ')
    for (let i in cookies) {
      let [cookieName, cookieVal] = cookies[i].split('=', 2)

      // explicitly ensure the cookie starts with `_ga_` so that we don't accidentally include
      // the `_ga` cookie
      if (cookieName.startsWith('_ga_')) {
        if (KEEPLIST.includes(cookieName)) { continue }

        gaCookies.push([cookieName, cookieVal])
      }
    }

    if (gaCookies.length <= maxCookies){return
    }

    gaCookies.sort((a, b) => { return (a[1] > b[1] ? -1 : 1) })

    for (let i in gaCookies) {
      if (i < maxCookies) continue
      $.removeCookie(gaCookies[i][0], { path: '/', domain: '.' + window.location.host })
    }
  }

//]]>



//<![CDATA[
  // Set Datadog custom attributes
  (function () {
    if (typeof window.datadog_attributes != 'object')
      window.datadog_attributes = {}
    window.datadog_attributes['pageType'] = 'other'
  })()

//]]>
