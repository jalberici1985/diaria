// Analizador del markdown reducido de las lecturas (ver components/campus/Markdown.tsx).

export type Block =
  | { t: "h2" | "h3" | "p" | "quote"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] }
  | { t: "box"; kind: string; title: string; body: string };

export function parse(src: string): Block[] {
  const lines = src.replace(/\r/g, "").split("\n");
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      i++;
      continue;
    }
    const box = l.match(/^:::(\w+)\s*(.*)$/);
    if (box) {
      const body: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") body.push(lines[i++]);
      i++;
      out.push({ t: "box", kind: box[1], title: box[2].trim(), body: body.join("\n") });
      continue;
    }
    if (l.startsWith("### ")) {
      out.push({ t: "h3", text: l.slice(4) });
      i++;
      continue;
    }
    if (l.startsWith("## ")) {
      out.push({ t: "h2", text: l.slice(3) });
      i++;
      continue;
    }
    if (l.startsWith("> ")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) q.push(lines[i++].slice(2));
      out.push({ t: "quote", text: q.join(" ") });
      continue;
    }
    if (/^- /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2));
      out.push({ t: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ""));
      out.push({ t: "ol", items });
      continue;
    }
    if (l.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i++]
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
      }
      out.push({ t: "table", rows });
      continue;
    }
    const p: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |> |- |\d+\. |\||:::)/.test(lines[i])) p.push(lines[i++]);
    out.push({ t: "p", text: p.join(" ") });
  }
  return out;
}
