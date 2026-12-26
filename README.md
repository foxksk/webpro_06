# webpro_06

ソースコード：https://github.com/foxksk/webpro_06

## 目次

### 利用者向け仕様書
- [利用者向け仕様書](user.md)

### 管理者向け仕様書
- [管理者向け仕様書](admin.md)

### 開発者向け仕様書
- [ブルーアーカイブの生徒目録](developer_bluearchive.md)
- [IIDXのハード地力S+曲まとめ](developer_iidx.md)
- [ラーメン屋まとめ](developer_ramen.md)

## 全体のページ遷移

```mermaid
stateDiagram-v2
    トップページ --> ブルーアーカイブの生徒目録: リンク
    トップページ --> IIDXのハード地力S+曲まとめ: リンク
    トップページ --> ラーメン屋まとめ: リンク
```