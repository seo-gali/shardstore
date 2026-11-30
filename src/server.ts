import { createApp } from "./app";

const port = Number(process.env.PORT ?? 8080);
// 인증이 없는 API라서 기본은 이 PC에서만 접속 가능. 다른 기기에 열려면 HOST=0.0.0.0
const host = process.env.HOST ?? "127.0.0.1";

const app = createApp();

app.listen(port, host, () => {
  console.log(`ShardStore server listening on http://${host}:${port}`);
});
