// 浏览器会把「按下点和松开点不同元素」的 click 派发给两者的最近公共祖先，
// 于是拖选文字移出弹窗后松手，就变成了一次「点击遮罩」。这里把这种跨元素 click 截断。
(() => {
  const MOVE_THRESHOLD = 4; // 位移小于该值仍视为正常点击，避免误伤按钮
  let press = null;

  addEventListener(
    'mousedown',
    (e) => {
      if (e.button !== 0) return;
      press = { el: e.target, x: e.clientX, y: e.clientY };
    },
    true
  );

  addEventListener(
    'click',
    (e) => {
      const p = press;
      press = null;
      if (!p || e.target === p.el) return;
      const moved = Math.abs(e.clientX - p.x) + Math.abs(e.clientY - p.y);
      if (moved > MOVE_THRESHOLD) e.stopPropagation();
    },
    true
  );
})();
