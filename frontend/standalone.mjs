import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync("dist/" + file, "utf8");
writeFileSync(
  "../NEXUS.html",
  read("index.html")
    .replace(
      /<script [^>]*src="\/([^"]+)"><\/script>/,
      (_, path) =>
        '<script type="module">' +
        read(path).replaceAll(/<\/script/gi, "<\\/script") +
        "</script>",
    )
    .replace(
      /<link [^>]*href="\/([^"]+)">/,
      (_, path) => "<style>" + read(path) + "</style>",
    ),
);
