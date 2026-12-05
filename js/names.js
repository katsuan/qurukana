// 表示に出すサービスの名前（自分と Q のなかま）。画面・カードの文に名前を直書きせず、ここから読む
// （q-oqrn の docs/structure.md「表示に出すサービスの名前」。テストが、かたまりの外の直書きを見つける）。
// HTML の <title>・見出し・OGP・manifest は JS を待たずに出すので直書き（名前を変えるときは grep -rn で探して直す）
// <service-names>
const SERVICE_NAME = { name: 'くるかな', en: 'QuruKana' };
const Q_NAMES = {
  oqrn: { name: 'おくるん', en: 'OQRN' },
};
// </service-names>
