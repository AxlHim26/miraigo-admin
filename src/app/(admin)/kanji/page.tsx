"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import { Heading, Switcher, QueryState, Empty } from "@/components/common/workspace";
import SectionManager from "@/components/modules/section-manager";
import { kanjiQuery } from "@/lib/resources";

function KanjiMap() {
  const [input, setInput] = useState("日");
  const [glyph, setGlyph] = useState("日");
  const query = useQuery(kanjiQuery(glyph));
  const valid = /^\p{Script=Han}$/u.test(input.trim());
  return <>
    <form className="flex flex-wrap items-start gap-3" onSubmit={e => {
      e.preventDefault();
      if (valid) setGlyph(input.trim());
    }}>
      <TextField label="Nhập một chữ Hán" value={input} error={!valid && !!input} onChange={e => setInput(e.target.value)}
        helperText={!valid && !!input ? "Chỉ nhập một chữ Hán." : undefined}/>
      <button className="action" disabled={!valid} type="submit">Tra cứu</button>
    </form>
    <QueryState query={query}/>
    {query.data && <section className="admin-panel divide-y">
      <div className="row">
        <strong className="rounded-xl bg-blue-50 p-5 text-5xl text-blue-700">{query.data.glyph}</strong>
        <div><p className="heading">Bộ thủ {query.data.radical}</p>
          <p className="secondary">Thành phần · {query.data.parts.join(" · ") || "—"}</p></div>
      </div>
      <div className="p-5">
        <h2 className="heading">Chữ liên quan</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {query.data.related.map(item => <button type="button" className="subtle flex-col p-4" key={item.glyph}
            onClick={() => { setInput(item.glyph); setGlyph(item.glyph); }}>
            <span className="text-2xl">{item.glyph}</span>
            <span className="secondary">{item.sameRadical ? "Cùng bộ" : item.sharedParts.join(" · ")}</span>
          </button>)}
          {!query.data.related.length && <Empty>Chưa tìm thấy chữ liên quan.</Empty>}
        </div>
      </div>
    </section>}
  </>;
}

export default function KanjiPage() {
  const [index, setIndex] = useState(0);
  return <>
    <Heading title="Hán tự">Kiểm tra quan hệ giữa các chữ hoặc quản lý bài học theo chương.</Heading>
    <Switcher labels={["Bản đồ Hán tự", "Bài trong khóa học"]} current={index} select={setIndex}/>
    {index === 0 ? <KanjiMap/> : <SectionManager type="KANJI"/>}
  </>;
}
