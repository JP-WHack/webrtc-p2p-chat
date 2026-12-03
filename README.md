# WebRTC P2P Terminal Chat

> サーバーを介さずピア間で直接つながる、ターミナル風の P2P チャット。

`Node.js`&nbsp;&nbsp;`WebRTC`&nbsp;&nbsp;`MIT`

───────────────

## Overview

WebRTC を使ったピアツーピア通信の学習ツール。シグナリングサーバーで接続を確立したあとは、メッセージはサーバーを経由せずピア間で直接送受信される。ブラウザで動くターミナル風 UI を備える。サーバーはメッセージの内容を一切閲覧・保存しない。

## Features

- WebRTC DataChannel による P2P 直接通信
- 接続確立のみを担うシグナリングサーバー（メッセージは中継しない）
- ターミナル風のチャット UI とコマンド操作
- 接続状態のリアルタイム監視
- STUN による NAT トラバーサル

## Stack

| 項目 | 詳細 |
|------|------|
| P2P | WebRTC RTCDataChannel |
| シグナリング | WebSocket |
| STUN | stun.l.google.com:19302 |
| サーバー | Node.js |

## Setup

```bash
git clone https://github.com/JP-WHack/webrtc-p2p-chat.git
cd webrtc-p2p-chat
npm install
npm start
```

ブラウザで表示された URL を開き、ピア ID を交換して接続する。

## License

MIT License — 誰でも自由に利用・改変・再配布できる。詳細は [LICENSE](LICENSE) を参照。

───────────────

<sub>MIT License · JP-WHack</sub>
