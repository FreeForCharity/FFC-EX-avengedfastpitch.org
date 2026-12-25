/* Live team schedule from GameChanger.

   To turn it on: in GameChanger on the web, a coach or team manager opens the
   team's Tools tab, picks "Create Scoreboard Widget" and copies the code. Put
   the widgetId from that code between the quotes below. Nothing else changes.

   While it is empty, or if GameChanger can't be reached, the pages keep
   showing the last saved schedule. */
;(function () {
  var widgetId = ''

  var saved = document.querySelector('.avs-calendar')
  if (!widgetId || !saved) return

  var box = document.createElement('div')
  box.id = 'ffc-live-schedule'
  saved.parentNode.insertBefore(box, saved)

  var sdk = document.createElement('script')
  sdk.src = 'https://widgets.gc.com/static/js/sdk.v1.js'
  sdk.onload = function () {
    try {
      window.GC.scoreboard.init({
        target: '#ffc-live-schedule',
        widgetId: widgetId,
        maxVerticalGamesVisible: 4,
      })
      saved.style.display = 'none'
    } catch (e) {
      box.remove()
    }
  }
  sdk.onerror = function () {
    box.remove()
  }
  document.head.appendChild(sdk)
})()
