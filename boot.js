// 주소 # 뒤의 케이크를 꺼내 받는 화면을 그린다. 문구는 고정 문자열만 innerHTML로 넣는다(사용자 값은 mount가 이스케이프).
(function () {
  var root = document.getElementById("app"), kit = giftKit(ASSETS), view = null
  var MSG = {
    empty: "받은 선물 링크로 열어 주세요.",
    broken: "링크가 잘렸거나 바뀐 것 같아요. 보낸 사람에게 다시 받아 주세요.",
    old: "이 브라우저에선 열 수 없어요. 최신 크롬이나 사파리로 열어 주세요.",
  }
  function show(code) { if (view) { view.destroy(); view = null } document.title = "케이크 꾸며서 보냈어! · Make a Wish"; root.innerHTML = '<p class="mw-msg">' + (MSG[code] || MSG.broken) + "</p>" }
  function go() {
    kit.unpackGift(location.hash).then(function (g) {
      if (view) view.destroy()
      root.innerHTML = ""
      document.title = g.from_name + "한테서 케이크 왔어! · Make a Wish"
      view = kit.mount(root, g)
    }, function (e) { show(e && e.message) })
  }
  window.addEventListener("hashchange", go)
  go()
})()
