import React, { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from "recharts";

// TODAY = 2026-06-02. Days sitting computed from landed date.
const TODAY = new Date("2026-06-02");
function daysSince(landed) {
  if (!landed) return null;
  return Math.floor((TODAY - new Date(landed)) / 86400000);
}
function unsoldBucket(days) {
  if (days == null) return "unknown";
  if (days <= 30)  return "u-0-30";
  if (days <= 60)  return "u-31-60";
  if (days <= 90)  return "u-61-90";
  return "u-90+";
}

const RAW_DATA = [{"inv":"CI808","wh":"11931001","yom":2025,"machine":"JCB 3DX 4WD","serial":"****0807","landed":"2025-05-01","loc":"JHB","usd":45000,"exp":22160.71,"res":832500,"ach":825000,"var":-0.9,"days":23,"sold":true,"auction":"A956","age":"0-30d","notes":""},{"inv":"CI808","wh":"11931002","yom":2025,"machine":"JCB 3DX 4WD","serial":"****1554","landed":"2025-05-01","loc":"JHB","usd":45000,"exp":22160.71,"res":832500,"ach":825000,"var":-0.9,"days":23,"sold":true,"auction":"A956","age":"0-30d","notes":""},{"inv":"CI0843","wh":"12083001","yom":2025,"machine":"JCB 3DX 4WD","serial":"****5643","landed":"2025-01-15","loc":"JHB","usd":45000,"exp":22396.3,"res":832500,"ach":910000,"var":9.31,"days":224,"sold":true,"auction":"A974","age":"180+d","notes":""},{"inv":"CI0843","wh":"12083002","yom":2025,"machine":"JCB 3DX 4WD","serial":"****0808","landed":"2025-01-15","loc":"JHB","usd":45000,"exp":22396.3,"res":832500,"ach":900000,"var":8.11,"days":162,"sold":true,"auction":"A963","age":"91-180d","notes":""},{"inv":"CI0843","wh":"12083003","yom":2025,"machine":"JCB 3DX 4WD","serial":"****5645","landed":"2025-01-15","loc":"JHB","usd":45000,"exp":22396.3,"res":832500,"ach":925000,"var":11.11,"days":224,"sold":true,"auction":"A974","age":"180+d","notes":""},{"inv":"CI0843","wh":"12083004","yom":2025,"machine":"JCB 3DX 4WD","serial":"****5893","landed":"2025-01-15","loc":"JHB","usd":45000,"exp":22396.3,"res":832500,"ach":830000,"var":-0.3,"days":196,"sold":true,"auction":"A969","age":"180+d","notes":""},{"inv":"CI0988","wh":"541272101","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****4203","landed":"2026-01-03","loc":"CPT","usd":40000,"exp":24101.21,"res":815000,"ach":810000,"var":-0.61,"days":22,"sold":true,"auction":"A266","age":"0-30d","notes":""},{"inv":"CI0988","wh":"541272102","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****3590","landed":"2026-01-03","loc":"CPT","usd":40000,"exp":24101.21,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI0990","wh":"541272201","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****3089","landed":"2026-01-03","loc":"JHB","usd":40000,"exp":21546.21,"res":815000,"ach":735000,"var":-9.82,"days":143,"sold":true,"auction":"A1036","age":"91-180d","notes":""},{"inv":"CI0990","wh":"541272202","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****1952","landed":"2026-01-03","loc":"JHB","usd":40000,"exp":21546.21,"res":815000,"ach":825000,"var":1.23,"days":24,"sold":true,"auction":"A1005","age":"0-30d","notes":""},{"inv":"CI0945","wh":"541263301","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****3366","landed":"2025-12-01","loc":"SPRINGS","usd":40000,"exp":21166.68,"res":815000,"ach":815000,"var":0.0,"days":50,"sold":true,"auction":"A1006","age":"31-60d","notes":""},{"inv":"CI0945","wh":"541263302","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****2881","landed":"2025-12-01","loc":"SPRINGS","usd":40000,"exp":21166.68,"res":815000,"ach":815000,"var":0.0,"days":104,"sold":true,"auction":"A1007","age":"91-180d","notes":""},{"inv":"CI0942","wh":"541262101","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****0544","landed":"2025-11-22","loc":"JHB","usd":40000,"exp":28570.43,"res":815000,"ach":810000,"var":-0.61,"days":66,"sold":true,"auction":"A1005","age":"61-90d","notes":""},{"inv":"CI0942","wh":"541262102","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****1893","landed":"2025-11-22","loc":"SPRINGS","usd":40000,"exp":28570.43,"res":815000,"ach":815000,"var":0.0,"days":101,"sold":true,"auction":"A1007","age":"91-180d","notes":""},{"inv":"CI0942","wh":"541262103","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****1883","landed":"2025-11-22","loc":"SPRINGS","usd":40000,"exp":28570.43,"res":815000,"ach":815000,"var":0.0,"days":101,"sold":true,"auction":"A1007","age":"91-180d","notes":""},{"inv":"CI0942","wh":"541262104","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****3752","landed":"2025-11-22","loc":"JHB","usd":40000,"exp":28570.43,"res":815000,"ach":810000,"var":-0.61,"days":66,"sold":true,"auction":"A1005","age":"61-90d","notes":""},{"inv":"CI0966","wh":"541266801","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****3121","landed":"2026-02-02","loc":"SPRINGS","usd":40000,"exp":20560.13,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI0966","wh":"541268802","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****2481","landed":"2026-02-02","loc":"SPRINGS","usd":40000,"exp":20560.13,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI0974","wh":"541268901","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****4162","landed":"2025-12-30","loc":"CPT","usd":40000,"exp":29085.82,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI0974","wh":"541268902","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****1817","landed":"2025-12-30","loc":"CPT","usd":40000,"exp":29085.82,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1002","wh":"541278401","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****5012","landed":"2026-01-30","loc":"JHB","usd":40000,"exp":20751.71,"res":815000,"ach":820000,"var":0.61,"days":25,"sold":true,"auction":"A1016","age":"0-30d","notes":""},{"inv":"CI1002","wh":"541278402","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****6736","landed":"2026-01-31","loc":"JHB","usd":40000,"exp":20751.71,"res":815000,"ach":810000,"var":-0.61,"days":24,"sold":true,"auction":"A1016","age":"0-30d","notes":""},{"inv":"CI0941","wh":"541261801","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****0403","landed":"2025-11-17","loc":"JHB","usd":95000,"exp":61224.22,"res":1836000,"ach":1875000,"var":2.12,"days":71,"sold":true,"auction":"A1005","age":"61-90d","notes":""},{"inv":"CI0941","wh":"541261802","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****0402","landed":"2025-11-17","loc":"JHB","usd":95000,"exp":61224.22,"res":1836000,"ach":1900000,"var":3.49,"days":99,"sold":true,"auction":"A1016","age":"91-180d","notes":""},{"inv":"CI0917","wh":"541257901","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****0358","landed":"2025-11-04","loc":"JHB","usd":90000,"exp":141044.66,"res":1836000,"ach":1850000,"var":0.76,"days":84,"sold":true,"auction":"A1005","age":"61-90d","notes":""},{"inv":"CI0917","wh":"541257902","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****0098","landed":"2025-11-04","loc":"JHB","usd":90000,"exp":107632.72,"res":2500000,"ach":2225000,"var":-11.0,"days":29,"sold":true,"auction":"A1001","age":"0-30d","notes":""},{"inv":"CI1016","wh":"541280101","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****10777","landed":"2025-05-05","loc":"JHB","usd":90000,"exp":87582.68,"res":1836000,"ach":1900000,"var":3.49,"days":324,"sold":true,"auction":"A1022","age":"180+d","notes":""},{"inv":"CI1016","wh":"541280102","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****10778","landed":"2026-02-05","loc":"JHB","usd":90000,"exp":87582.68,"res":1836000,"ach":1700000,"var":-7.41,"days":54,"sold":true,"auction":"A1025","age":"31-60d","notes":""},{"inv":"CI1018","wh":"541280401","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****0685","landed":"2026-02-05","loc":"JHB","usd":90000,"exp":87582.68,"res":1836000,"ach":1700000,"var":-7.41,"days":54,"sold":true,"auction":"A1025","age":"31-60d","notes":""},{"inv":"CI1018","wh":"541280402","yom":2025,"machine":"CATERPILLAR 323D3","serial":"*****687","landed":"2026-02-05","loc":"JHB","usd":90000,"exp":87582.68,"res":1836000,"ach":1725000,"var":-6.05,"days":54,"sold":true,"auction":"A1025","age":"31-60d","notes":""},{"inv":"CI0922","wh":"541281701","yom":2022,"machine":"CATERPILLAR 140GC GRADER","serial":"*****0358","landed":"2026-01-29","loc":"JHB","usd":110000,"exp":84614.42,"res":1870000,"ach":2300000,"var":22.99,"days":26,"sold":true,"auction":"A1016","age":"0-30d","notes":"Storage added due to no permit and permit app"},{"inv":"CI1024","wh":"541283301","yom":2020,"machine":"CATERPILLAR 140K GRADER","serial":"*****5480","landed":null,"loc":"JHB","usd":133000,"exp":72579.42,"res":2261000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1027","wh":"541285701","yom":2025,"machine":"SEM 655G","serial":"*****408","landed":"2026-03-01","loc":"JHB","usd":60000,"exp":206870.95,"res":986000,"ach":986000,"var":0.0,"days":78,"sold":true,"auction":"A1035","age":"61-90d","notes":""},{"inv":"CI1027","wh":"541285702","yom":2025,"machine":"SEM 655G","serial":"*****390","landed":"2026-03-01","loc":"JHB","usd":60000,"exp":206870.95,"res":986000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1027","wh":"541285703","yom":2025,"machine":"SEM 655G","serial":"*****423","landed":"2026-03-01","loc":"JHB","usd":60000,"exp":206870.95,"res":986000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1027","wh":"541285704","yom":2025,"machine":"SEM 655G","serial":"*****424","landed":"2026-03-01","loc":"JHB","usd":60000,"exp":206870.95,"res":986000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1039","wh":"541304601","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****12526","landed":"2026-03-12","loc":"JHB","usd":40000,"exp":26007.79,"res":815000,"ach":775000,"var":-4.91,"days":19,"sold":true,"auction":"A1025","age":"0-30d","notes":""},{"inv":"CI1039","wh":"541304602","yom":2025,"machine":"JCB 3DX 4WD","serial":"*****12190","landed":"2026-03-12","loc":"JHB","usd":40000,"exp":26007.79,"res":815000,"ach":800000,"var":-1.84,"days":19,"sold":true,"auction":"A1025","age":"0-30d","notes":""},{"inv":"PI1022","wh":"541283001","yom":2025,"machine":"CASE 1107NX SOIL COMPACTOR","serial":"*****0142","landed":"2026-03-12","loc":"SPRINGS","usd":40000,"exp":47973.89,"res":726000,"ach":725000,"var":-0.14,"days":56,"sold":true,"auction":"A1032","age":"31-60d","notes":"SOLD ON JHB AUCTION"},{"inv":"PI1022","wh":"541283002","yom":2025,"machine":"CASE 1107NX SOIL COMPACTOR","serial":"*****1249","landed":"2026-03-12","loc":"JHB","usd":40000,"exp":47973.89,"res":726000,"ach":725000,"var":-0.14,"days":56,"sold":true,"auction":"A1032","age":"31-60d","notes":""},{"inv":"PI1022","wh":"541283003","yom":2025,"machine":"CASE 1107NX SOIL COMPACTOR","serial":"*****0404","landed":"2026-03-12","loc":"JHB","usd":40000,"exp":47973.89,"res":726000,"ach":770000,"var":6.06,"days":19,"sold":true,"auction":"A1035","age":"0-30d","notes":""},{"inv":"PI1022","wh":"541283004","yom":2025,"machine":"CASE 1107NX SOIL COMPACTOR","serial":"*****0419","landed":"2026-03-12","loc":"JHB","usd":40000,"exp":47973.89,"res":726000,"ach":745000,"var":2.62,"days":19,"sold":true,"auction":"A1025","age":"0-30d","notes":""},{"inv":"CI1056","wh":"541317901","yom":2020,"machine":"CATERPILLAR 330GC","serial":"*****0062","landed":"2026-04-19","loc":"JHB","usd":100000,"exp":190048.63,"res":1750000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1056","wh":"541317902","yom":2019,"machine":"CATERPILLAR 330GC","serial":"*****0808","landed":"2026-04-19","loc":"SPRINGS","usd":100000,"exp":190048.63,"res":1750000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1056","wh":"541317903","yom":2019,"machine":"CATERPILLAR 330GC","serial":"*****0236","landed":"2026-04-19","loc":"JHB","usd":100000,"exp":190048.63,"res":1750000,"ach":1600000,"var":-8.57,"days":37,"sold":true,"auction":"A1036","age":"31-60d","notes":""},{"inv":"CI1056","wh":"541317904","yom":2019,"machine":"CATERPILLAR 330GC","serial":"*****0812","landed":"2026-04-19","loc":"SPRINGS","usd":100000,"exp":190048.63,"res":1750000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1064","wh":"541317801","yom":2026,"machine":"CATERPILLAR 324 EXC","serial":"*****0204","landed":"2026-04-19","loc":"JHB","usd":116000,"exp":103051.74,"res":2030000,"ach":1575000,"var":-22.41,"days":37,"sold":true,"auction":"A1036","age":"31-60d","notes":""},{"inv":"CI1064","wh":"541317802","yom":2026,"machine":"CATERPILLAR 324 EXC","serial":"*****0221","landed":"2026-04-19","loc":"SPRINGS","usd":116000,"exp":103051.74,"res":2030000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1064","wh":"541317803","yom":2026,"machine":"CATERPILLAR 324 EXC","serial":"*****0223","landed":"2026-04-19","loc":"JHB","usd":116000,"exp":103051.74,"res":2030000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1064","wh":"541317804","yom":2026,"machine":"CATERPILLAR 324 EXC","serial":"*****0224","landed":"2026-04-19","loc":"JHB","usd":116000,"exp":103051.74,"res":2030000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1102","wh":"541320901","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****4634","landed":"2026-04-19","loc":"SPRINGS","usd":40000,"exp":24569.53,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1102","wh":"541320902","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****1652","landed":"2026-04-19","loc":"SPRINGS","usd":40000,"exp":24569.53,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1104","wh":"541320801","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****1339","landed":"2026-04-23","loc":"JHB","usd":40000,"exp":24569.53,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1104","wh":"541320802","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****3205","landed":"2026-04-23","loc":"JHB","usd":40000,"exp":24569.53,"res":815000,"ach":760000,"var":-6.75,"days":33,"sold":true,"auction":"A1036","age":"31-60d","notes":""},{"inv":"CI1101","wh":"541321001","yom":2026,"machine":"CAT 424 BACKHOE LOADER","serial":"*****0776","landed":"2026-04-23","loc":"JHB","usd":45000,"exp":24569.53,"res":845103,"ach":850000,"var":0.58,"days":33,"sold":true,"auction":"A1036","age":"31-60d","notes":""},{"inv":"CI1101","wh":"541321002","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****9527","landed":"2026-04-23","loc":"JHB","usd":40000,"exp":24569.53,"res":815000,"ach":800000,"var":-1.84,"days":14,"sold":true,"auction":"A1032","age":"0-30d","notes":""},{"inv":"CI1100","wh":"541321101","yom":2026,"machine":"Case 770NX","serial":"*****8798","landed":"2026-04-23","loc":"SPRINGS","usd":38000,"exp":23826.52,"res":745513,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1100","wh":"541321102","yom":2026,"machine":"JCB 3DX 4WD","serial":"****6754","landed":"2026-04-23","loc":"SPRINGS","usd":40000,"exp":23573.02,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1080","wh":"541324201","yom":2025,"machine":"CASE 770NW BACKHOE LOADER","serial":"*****9105","landed":"2026-05-18","loc":"DBN","usd":38000,"exp":32540.98,"res":745513,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1080","wh":"541324202","yom":2026,"machine":"CASE 770NW BACKHOE LOADER","serial":"*****9088","landed":"2026-05-18","loc":"DBN","usd":38000,"exp":32540.98,"res":745513,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1080","wh":"541324203","yom":2026,"machine":"CASE 770NW BACKHOE LOADER","serial":"*****9099","landed":"2026-05-18","loc":"DBN","usd":38000,"exp":32540.98,"res":745513,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1080","wh":"541324204","yom":2026,"machine":"CASE 770NW BACKHOE LOADER","serial":"*****9095","landed":"2026-05-18","loc":"DBN","usd":38000,"exp":32540.98,"res":745513,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1106","wh":"541324801","yom":2017,"machine":"Caterpillat 320D2","serial":"*****0139","landed":"2026-05-07","loc":"ON ROUTE","usd":null,"exp":142135.47,"res":700000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":"PERMIT"},{"inv":"CI1078","wh":"541325001","yom":2026,"machine":"Caterpillar 321 EXC","serial":"*****0220","landed":"2026-05-21","loc":"DBN","usd":850000,"exp":103464.99,"res":1445000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1078","wh":"541325002","yom":2026,"machine":"Caterpillar 321 EXC","serial":"*****0219","landed":"2026-05-21","loc":"ON ROUTE","usd":850000,"exp":103464.99,"res":1445000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1078","wh":"541325003","yom":2026,"machine":"Caterpillar 321 EXC","serial":"*****0192","landed":"2026-05-21","loc":"DBN","usd":850000,"exp":103464.99,"res":1445000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1078","wh":"541325004","yom":2026,"machine":"Caterpillar 321 EXC","serial":"*****0193","landed":"2026-05-21","loc":"DBN","usd":850000,"exp":103464.99,"res":1445000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1113","wh":"541330801","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****9628","landed":"2026-05-29","loc":"ON ROUTE","usd":40000,"exp":null,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""},{"inv":"CI1113","wh":"541330802","yom":2026,"machine":"JCB 3DX 4WD","serial":"*****4830","landed":"2026-05-29","loc":"ON ROUTE","usd":40000,"exp":null,"res":815000,"ach":null,"var":null,"days":null,"sold":false,"auction":"","age":"Active","notes":""}];

// Enrich each record with live days-sitting for unsold
const DATA = RAW_DATA.map(d => {
  if (d.sold) return d;
  const sitting = daysSince(d.landed);
  return { ...d, sitting, uBucket: unsoldBucket(sitting) };
});

const AGE_ORDER  = ["0-30d","31-60d","61-90d","91-180d","180+d","Active"];
const AGE_COLORS = {"0-30d":"#22d3a0","31-60d":"#f59e0b","61-90d":"#f97316","91-180d":"#ef4444","180+d":"#7c3aed","Active":"#64748b"};
const AGE_LABELS = {"0-30d":"0–30 Days","31-60d":"31–60 Days","61-90d":"61–90 Days","91-180d":"91–180 Days","180+d":"180+ Days","Active":"Unsold / Active"};
const LOC_COLORS = {"JHB":"#38bdf8","SPRINGS":"#818cf8","CPT":"#34d399","DBN":"#fb923c","ON ROUTE":"#94a3b8","":"#cbd5e1"};

const UBUCKET_ORDER  = ["u-0-30","u-31-60","u-61-90","u-90+","unknown"];
const UBUCKET_LABELS = {"u-0-30":"0–30 Days","u-31-60":"31–60 Days","u-61-90":"61–90 Days","u-90+":"90+ Days ⚠️","unknown":"No Landed Date"};
const UBUCKET_COLORS = {"u-0-30":"#22d3a0","u-31-60":"#f59e0b","u-61-90":"#f97316","u-90+":"#ef4444","unknown":"#64748b"};
const UBUCKET_BG    = {"u-0-30":"#0d2e22","u-31-60":"#2d220a","u-61-90":"#2d1705","u-90+":"#2d0f0f","unknown":"#1a1f2e"};

const fmt    = n => n == null ? "—" : "R " + Math.round(n).toLocaleString("en-ZA");
const fmtUSD = n => n == null ? "—" : "$ " + Math.round(n).toLocaleString("en-US");
const pct    = n => n == null ? "—" : (n > 0 ? "+" : "") + n.toFixed(2) + "%";

export default function StockDashboard() {
  const [tab, setTab]           = useState("overview");
  const [locFilter, setLocFilter]   = useState("All");
  const [ageFilter, setAgeFilter]   = useState("All");
  const [soldFilter, setSoldFilter] = useState("All");
  const [uBucketFilter, setUBucketFilter] = useState("All");
  const [search, setSearch]     = useState("");
  const [sortCol, setSortCol]   = useState("inv");
  const [sortDir, setSortDir]   = useState("asc");
  const [selectedRow, setSelectedRow] = useState(null);

  const locations = useMemo(() =>
    ["All", ...Array.from(new Set(DATA.map(d => d.loc).filter(Boolean))).sort()], []);

  // Unsold only, enriched
  const unsoldData = useMemo(() => DATA.filter(d => !d.sold), []);

  const filtered = useMemo(() => DATA.filter(d => {
    if (locFilter !== "All" && d.loc !== locFilter) return false;
    if (ageFilter !== "All" && d.age !== ageFilter) return false;
    if (soldFilter === "Sold" && !d.sold) return false;
    if (soldFilter === "Unsold" && d.sold) return false;
    if (uBucketFilter !== "All" && d.sold) return false;
    if (uBucketFilter !== "All" && !d.sold && d.uBucket !== uBucketFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!d.machine.toLowerCase().includes(q) && !d.inv.toLowerCase().includes(q) && !d.serial.toLowerCase().includes(q)) return false;
    }
    return true;
  }), [locFilter, ageFilter, soldFilter, uBucketFilter, search]);

  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    let av = a[sortCol], bv = b[sortCol];
    if (av == null) av = sortDir === "asc" ? Infinity : -Infinity;
    if (bv == null) bv = sortDir === "asc" ? Infinity : -Infinity;
    if (typeof av === "string") av = av.toLowerCase();
    if (typeof bv === "string") bv = bv.toLowerCase();
    return av < bv ? (sortDir === "asc" ? -1 : 1) : av > bv ? (sortDir === "asc" ? 1 : -1) : 0;
  }), [filtered, sortCol, sortDir]);

  const stats = useMemo(() => {
    const sold    = DATA.filter(d => d.sold);
    const unsold  = DATA.filter(d => !d.sold);
    const avgDays = sold.filter(d => d.days).reduce((s,d,_,a) => s+d.days/a.length, 0);
    const avgVar  = sold.filter(d => d.var!=null).reduce((s,d,_,a) => s+d.var/a.length, 0);
    const unsoldRes = unsold.reduce((s,d) => s+(d.res||0), 0);
    const longestSitting = unsold.filter(d=>d.sitting!=null).sort((a,b)=>b.sitting-a.sitting)[0];
    return {
      total: DATA.length, sold: sold.length, unsold: unsold.length,
      totalReserve: DATA.reduce((s,d) => s+(d.res||0), 0),
      avgDays, avgVar, unsoldRes, longestSitting
    };
  }, []);

  const ageBucketData  = useMemo(() => AGE_ORDER.map(k => ({
    name: AGE_LABELS[k], key: k,
    count: DATA.filter(d => d.age === k).length,
    reserve: DATA.filter(d => d.age === k).reduce((s,d) => s+(d.res||0), 0) / 1e6,
  })), []);

  const unsoldAgingData = useMemo(() => UBUCKET_ORDER.map(k => {
    const items = unsoldData.filter(d => d.uBucket === k);
    return {
      key: k, name: UBUCKET_LABELS[k],
      count: items.length,
      reserve: items.reduce((s,d) => s+(d.res||0), 0) / 1e6,
    };
  }).filter(d => d.count > 0), [unsoldData]);

  const machineData = useMemo(() => {
    const m = {};
    DATA.forEach(d => { m[d.machine] = m[d.machine] || {sold:0,unsold:0}; d.sold ? m[d.machine].sold++ : m[d.machine].unsold++; });
    return Object.entries(m).map(([name,v]) => ({
      name: name.length>22 ? name.slice(0,22)+"…" : name, ...v, total: v.sold+v.unsold
    })).sort((a,b) => b.total-a.total);
  }, []);

  const toggleSort = col => {
    if (sortCol === col) setSortDir(d => d==="asc"?"desc":"asc");
    else { setSortCol(col); setSortDir("asc"); }
  };
  const SortIcon = ({col}) => sortCol===col ? (sortDir==="asc"?" ↑":" ↓") : " ↕";

  const sitting90Plus = unsoldData.filter(d => d.sitting != null && d.sitting > 90)
    .sort((a,b) => b.sitting - a.sitting);

  const cardStyle = (color) => ({
    background:"#131e30", border:"1px solid #1e3a5f", borderRadius:14,
    padding:"16px 18px", position:"relative", overflow:"hidden",
    borderTop: `3px solid ${color}`
  });

  return (
    <div style={{fontFamily:"'DM Sans','Segoe UI',sans-serif", background:"#0b1120", minHeight:"100vh", color:"#e2e8f0"}}>

      {/* ── Header ── */}
      <div style={{background:"linear-gradient(135deg,#0f172a,#1e293b)", borderBottom:"1px solid #1e3a5f", padding:"20px 32px", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        <div style={{display:"flex", alignItems:"center", gap:16}}>
          <div style={{width:40,height:40,borderRadius:10,background:"linear-gradient(135deg,#f59e0b,#f97316)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>⚙</div>
          <div>
            <div style={{fontSize:20,fontWeight:700,letterSpacing:"-0.5px",color:"#f1f5f9"}}>Stock Aging Dashboard</div>
            <div style={{fontSize:12,color:"#64748b",marginTop:2}}>Consignment · Heavy Equipment · As at 02 Jun 2026</div>
          </div>
        </div>
        <div style={{display:"flex",gap:24}}>
          {["overview","unsold aging","aging","inventory"].map(t => (
            <button key={t} onClick={()=>setTab(t)} style={{background:"none",border:"none",cursor:"pointer",color:tab===t?"#f59e0b":"#64748b",fontWeight:tab===t?700:400,borderBottom:tab===t?"2px solid #f59e0b":"2px solid transparent",paddingBottom:4,textTransform:"capitalize",fontSize:14,transition:"all 0.2s"}}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:"28px 32px", maxWidth:1400, margin:"0 auto"}}>

        {/* ── KPI Strip ── */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:12,marginBottom:28}}>
          {[
            {label:"Total Units",    value:stats.total,       sub:"in portfolio",              icon:"📦", color:"#38bdf8"},
            {label:"Sold",           value:stats.sold,        sub:`${((stats.sold/stats.total)*100).toFixed(0)}% sell-through`, icon:"✅", color:"#22d3a0"},
            {label:"Unsold",         value:stats.unsold,      sub:"active stock",              icon:"⏳", color:"#f59e0b"},
            {label:"Unsold Reserve", value:"R "+(stats.unsoldRes/1e6).toFixed(1)+"M", sub:"tied-up capital", icon:"🔒", color:"#ef4444"},
            {label:"Total Reserve",  value:"R "+(stats.totalReserve/1e6).toFixed(1)+"M", sub:"gross portfolio", icon:"📊", color:"#818cf8"},
            {label:"Avg Days to Sell",value:stats.avgDays.toFixed(0)+"d", sub:"sold units only", icon:"🕐", color:"#fb923c"},
            {label:"Longest Sitting", value:stats.longestSitting ? stats.longestSitting.sitting+"d" : "—",
              sub: stats.longestSitting ? stats.longestSitting.inv+" unsold" : "all have landed dates",
              icon:"🚨", color: stats.longestSitting && stats.longestSitting.sitting>90 ? "#ef4444" : "#f59e0b"},
          ].map((k,i) => (
            <div key={i} style={cardStyle(k.color)}>
              <div style={{fontSize:20,marginBottom:5}}>{k.icon}</div>
              <div style={{fontSize:20,fontWeight:800,color:k.color,lineHeight:1,letterSpacing:"-1px"}}>{k.value}</div>
              <div style={{fontSize:10,fontWeight:600,color:"#94a3b8",marginTop:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>{k.label}</div>
              <div style={{fontSize:10,color:"#475569",marginTop:2}}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* ════════════════════ OVERVIEW TAB ════════════════════ */}
        {tab==="overview" && (
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:20}}>
            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24}}>
              <div style={{fontSize:15,fontWeight:700,marginBottom:18,color:"#f1f5f9"}}>Units by Machine Type</div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={machineData} layout="vertical" margin={{left:10,right:30}}>
                  <XAxis type="number" tick={{fill:"#64748b",fontSize:11}} axisLine={false} tickLine={false}/>
                  <YAxis type="category" dataKey="name" width={170} tick={{fill:"#94a3b8",fontSize:11}} axisLine={false} tickLine={false}/>
                  <Tooltip contentStyle={{background:"#1e293b",border:"1px solid #334155",borderRadius:8,color:"#e2e8f0",fontSize:12}}/>
                  <Bar dataKey="sold"   name="Sold"   stackId="a" fill="#22d3a0" radius={[0,0,0,0]}/>
                  <Bar dataKey="unsold" name="Unsold" stackId="a" fill="#f59e0b" radius={[0,4,4,0]}/>
                  <Legend wrapperStyle={{fontSize:12,color:"#94a3b8"}}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24}}>
              <div style={{fontSize:15,fontWeight:700,marginBottom:18,color:"#f1f5f9"}}>Units by Location</div>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={Object.entries(DATA.reduce((a,d)=>{const l=d.loc||"?";a[l]=(a[l]||0)+1;return a},{})).map(([name,value])=>({name,value}))}
                    dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} innerRadius={35} paddingAngle={3}>
                    {Object.keys(LOC_COLORS).map((k,i)=><Cell key={i} fill={LOC_COLORS[k]}/>)}
                  </Pie>
                  <Tooltip contentStyle={{background:"#1e293b",border:"1px solid #334155",borderRadius:8,fontSize:12,color:"#e2e8f0"}}/>
                </PieChart>
              </ResponsiveContainer>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>
                {Object.entries(DATA.reduce((a,d)=>{const l=d.loc||"?";a[l]=(a[l]||0)+1;return a},{})).map(([name,cnt],i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:4,fontSize:11}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:LOC_COLORS[name]||"#64748b"}}/>
                    <span style={{color:"#94a3b8"}}>{name}: <strong style={{color:"#e2e8f0"}}>{cnt}</strong></span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24}}>
              <div style={{fontSize:15,fontWeight:700,marginBottom:14,color:"#f1f5f9"}}>⚠️ Attention Required</div>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {DATA.filter(d=>d.notes&&d.notes.trim()).slice(0,6).map((d,i)=>(
                  <div key={i} style={{background:"#1e293b",borderRadius:8,padding:"10px 14px",borderLeft:"3px solid #f59e0b"}}>
                    <div style={{fontWeight:600,fontSize:13,color:"#fbbf24"}}>{d.inv} – {d.wh}</div>
                    <div style={{fontSize:12,color:"#94a3b8",marginTop:2}}>{d.machine} · {d.loc}</div>
                    <div style={{fontSize:12,color:"#f97316",marginTop:4}}>{d.notes}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24}}>
              <div style={{fontSize:15,fontWeight:700,marginBottom:14,color:"#f1f5f9"}}>🏆 Best Price Achieved</div>
              {DATA.filter(d=>d.var!=null).sort((a,b)=>b.var-a.var).slice(0,6).map((d,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:i<5?"1px solid #1e3a5f":"none"}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,color:"#e2e8f0"}}>{d.inv} · {d.serial}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{d.machine}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:14,fontWeight:700,color:d.var>=0?"#22d3a0":"#ef4444"}}>{pct(d.var)}</div>
                    <div style={{fontSize:11,color:"#64748b"}}>{fmt(d.ach)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════ UNSOLD AGING TAB ════════════════════ */}
        {tab==="unsold aging" && (
          <div style={{display:"flex",flexDirection:"column",gap:20}}>

            {/* Summary band cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
              {UBUCKET_ORDER.filter(k => unsoldData.some(d=>d.uBucket===k)).map(k => {
                const items = unsoldData.filter(d => d.uBucket===k);
                const totalRes = items.reduce((s,d)=>s+(d.res||0),0);
                const isAlert = k==="u-90+" || k==="u-61-90";
                return (
                  <div key={k} style={{background:UBUCKET_BG[k], border:`1px solid ${UBUCKET_COLORS[k]}44`, borderRadius:14, padding:20, borderTop:`3px solid ${UBUCKET_COLORS[k]}`}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                      <div style={{fontSize:14,fontWeight:700,color:UBUCKET_COLORS[k]}}>{UBUCKET_LABELS[k]}</div>
                      {isAlert && <span style={{background:"#ef444422",color:"#ef4444",fontSize:10,fontWeight:700,padding:"2px 6px",borderRadius:20}}>ACTION</span>}
                    </div>
                    <div style={{fontSize:28,fontWeight:800,color:UBUCKET_COLORS[k],marginBottom:4}}>{items.length}</div>
                    <div style={{fontSize:11,color:"#94a3b8",marginBottom:12}}>units sitting unsold</div>
                    <div style={{background:"#0b112066",borderRadius:8,padding:"8px 12px"}}>
                      <div style={{fontSize:10,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.5px"}}>Reserve at Risk</div>
                      <div style={{fontSize:15,fontWeight:700,color:"#e2e8f0",marginTop:2}}>R {(totalRes/1e6).toFixed(2)}M</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chart */}
            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24}}>
              <div style={{fontSize:15,fontWeight:700,marginBottom:6,color:"#f1f5f9"}}>Unsold Stock Aging — Days Sitting Since Landed</div>
              <div style={{fontSize:12,color:"#64748b",marginBottom:18}}>Calculated from landed date to today (02 Jun 2026)</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={unsoldAgingData} margin={{right:20}}>
                  <XAxis dataKey="name" tick={{fill:"#94a3b8",fontSize:12}} axisLine={false} tickLine={false}/>
                  <YAxis yAxisId="left" tick={{fill:"#64748b",fontSize:11}} axisLine={false} tickLine={false}/>
                  <YAxis yAxisId="right" orientation="right" tick={{fill:"#64748b",fontSize:11}} axisLine={false} tickLine={false} unit="M"/>
                  <Tooltip contentStyle={{background:"#1e293b",border:"1px solid #334155",borderRadius:8,color:"#e2e8f0",fontSize:12}} formatter={(v,name)=>name==="Units"?v:"R "+v.toFixed(2)+"M"}/>
                  <Legend wrapperStyle={{fontSize:12,color:"#94a3b8"}}/>
                  <Bar yAxisId="left" dataKey="count" name="Units" radius={[6,6,0,0]}>
                    {unsoldAgingData.map((e,i)=><Cell key={i} fill={UBUCKET_COLORS[e.key]}/>)}
                  </Bar>
                  <Bar yAxisId="right" dataKey="reserve" name="Reserve (RM)" fill="#38bdf8" opacity={0.35} radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* 90+ day alert table */}
            {sitting90Plus.length > 0 && (
              <div style={{background:"#1a0d0d",border:"1px solid #ef444433",borderRadius:14,padding:24}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                  <span style={{fontSize:18}}>🚨</span>
                  <div>
                    <div style={{fontSize:15,fontWeight:700,color:"#ef4444"}}>Critical — Unsold Over 90 Days</div>
                    <div style={{fontSize:12,color:"#94a3b8",marginTop:2}}>{sitting90Plus.length} units require immediate attention</div>
                  </div>
                </div>
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                    <thead>
                      <tr style={{borderBottom:"1px solid #ef444433"}}>
                        {["INV","Machine","Serial","Location","Landed","Days Sitting","Reserve","Expenses","Notes"].map(h=>(
                          <th key={h} style={{padding:"8px 12px",textAlign:"left",color:"#ef4444",fontWeight:600,fontSize:11,textTransform:"uppercase",letterSpacing:"0.5px",whiteSpace:"nowrap"}}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sitting90Plus.map((d,i)=>(
                        <tr key={i} style={{borderBottom:"1px solid #2d1515",background:i%2===0?"transparent":"#1f0e0e"}}>
                          <td style={{padding:"10px 12px",color:"#f59e0b",fontWeight:700}}>{d.inv}</td>
                          <td style={{padding:"10px 12px",color:"#e2e8f0"}}>{d.machine}</td>
                          <td style={{padding:"10px 12px",color:"#64748b",fontFamily:"monospace",fontSize:12}}>{d.serial}</td>
                          <td style={{padding:"10px 12px"}}>
                            <span style={{background:(LOC_COLORS[d.loc]||"#64748b")+"22",color:LOC_COLORS[d.loc]||"#94a3b8",padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>{d.loc}</span>
                          </td>
                          <td style={{padding:"10px 12px",color:"#94a3b8"}}>{d.landed||"—"}</td>
                          <td style={{padding:"10px 12px",textAlign:"right"}}>
                            <span style={{background:"#ef444422",color:"#ef4444",padding:"3px 10px",borderRadius:20,fontWeight:700,fontSize:13}}>{d.sitting}d</span>
                          </td>
                          <td style={{padding:"10px 12px",color:"#e2e8f0",textAlign:"right"}}>{fmt(d.res)}</td>
                          <td style={{padding:"10px 12px",color:"#94a3b8",textAlign:"right"}}>{fmt(d.exp)}</td>
                          <td style={{padding:"10px 12px",color:"#f97316",fontSize:12}}>{d.notes||"—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Full unsold list grouped by bucket */}
            {UBUCKET_ORDER.filter(k=>unsoldData.some(d=>d.uBucket===k)).map(k=>{
              const items = unsoldData.filter(d=>d.uBucket===k).sort((a,b)=>(b.sitting||0)-(a.sitting||0));
              return (
                <div key={k} style={{background:"#131e30",border:`1px solid ${UBUCKET_COLORS[k]}33`,borderRadius:14,padding:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                    <div style={{fontSize:14,fontWeight:700,color:UBUCKET_COLORS[k]}}>{UBUCKET_LABELS[k]}</div>
                    <div style={{fontSize:12,color:"#64748b"}}>{items.length} units · R {(items.reduce((s,d)=>s+(d.res||0),0)/1e6).toFixed(2)}M reserve</div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:10}}>
                    {items.map((d,i)=>(
                      <div key={i} style={{background:"#0b1120",borderRadius:10,padding:"12px 14px",borderLeft:`3px solid ${UBUCKET_COLORS[k]}`}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                          <div>
                            <div style={{fontWeight:700,fontSize:13,color:"#f59e0b"}}>{d.inv}</div>
                            <div style={{fontSize:12,color:"#e2e8f0",marginTop:2}}>{d.machine}</div>
                            <div style={{fontSize:11,color:"#64748b",marginTop:2}}>{d.serial} · {d.loc}</div>
                          </div>
                          <div style={{textAlign:"right"}}>
                            <div style={{fontSize:18,fontWeight:800,color:UBUCKET_COLORS[k],lineHeight:1}}>{d.sitting != null ? d.sitting+"d" : "—"}</div>
                            <div style={{fontSize:10,color:"#64748b",marginTop:2}}>sitting</div>
                          </div>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between",marginTop:10,paddingTop:8,borderTop:"1px solid #1e3a5f"}}>
                          <div>
                            <div style={{fontSize:10,color:"#64748b"}}>RESERVE</div>
                            <div style={{fontSize:12,fontWeight:600,color:"#e2e8f0"}}>{fmt(d.res)}</div>
                          </div>
                          <div style={{textAlign:"right"}}>
                            <div style={{fontSize:10,color:"#64748b"}}>LANDED</div>
                            <div style={{fontSize:12,color:"#94a3b8"}}>{d.landed||"—"}</div>
                          </div>
                        </div>
                        {d.notes && <div style={{marginTop:8,fontSize:11,color:"#f97316",background:"#f9731611",borderRadius:6,padding:"4px 8px"}}>{d.notes}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ════════════════════ AGING TAB (sold) ════════════════════ */}
        {tab==="aging" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24,gridColumn:"1 / -1"}}>
              <div style={{fontSize:15,fontWeight:700,marginBottom:18,color:"#f1f5f9"}}>Stock Aging Distribution — Unit Count & Reserve Value (R M)</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={ageBucketData} margin={{right:20}}>
                  <XAxis dataKey="name" tick={{fill:"#94a3b8",fontSize:12}} axisLine={false} tickLine={false}/>
                  <YAxis yAxisId="left" tick={{fill:"#64748b",fontSize:11}} axisLine={false} tickLine={false}/>
                  <YAxis yAxisId="right" orientation="right" tick={{fill:"#64748b",fontSize:11}} axisLine={false} tickLine={false} unit="M"/>
                  <Tooltip contentStyle={{background:"#1e293b",border:"1px solid #334155",borderRadius:8,color:"#e2e8f0",fontSize:12}} formatter={(v,name)=>name==="Units"?v:"R "+v.toFixed(1)+"M"}/>
                  <Legend wrapperStyle={{fontSize:12,color:"#94a3b8"}}/>
                  <Bar yAxisId="left" dataKey="count" name="Units" radius={[6,6,0,0]}>
                    {ageBucketData.map((e,i)=><Cell key={i} fill={AGE_COLORS[e.key]}/>)}
                  </Bar>
                  <Bar yAxisId="right" dataKey="reserve" name="Reserve (RM)" fill="#38bdf8" opacity={0.4} radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {AGE_ORDER.map(bucket=>{
              const items = DATA.filter(d=>d.age===bucket);
              if (!items.length) return null;
              const totalRes = items.reduce((s,d)=>s+(d.res||0),0);
              const sold = items.filter(d=>d.sold).length;
              return (
                <div key={bucket} style={{background:"#131e30",border:`1px solid ${AGE_COLORS[bucket]}33`,borderRadius:14,padding:20,borderTop:`3px solid ${AGE_COLORS[bucket]}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                    <div style={{fontSize:14,fontWeight:700,color:AGE_COLORS[bucket]}}>{AGE_LABELS[bucket]}</div>
                    <div style={{fontSize:12,color:"#64748b"}}>{items.length} units</div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
                    <div style={{background:"#0b1120",borderRadius:8,padding:"8px 12px"}}>
                      <div style={{fontSize:11,color:"#64748b"}}>RESERVE</div>
                      <div style={{fontSize:14,fontWeight:700,color:"#e2e8f0"}}>R {(totalRes/1e6).toFixed(2)}M</div>
                    </div>
                    <div style={{background:"#0b1120",borderRadius:8,padding:"8px 12px"}}>
                      <div style={{fontSize:11,color:"#64748b"}}>SOLD</div>
                      <div style={{fontSize:14,fontWeight:700,color:"#22d3a0"}}>{sold} / {items.length}</div>
                    </div>
                  </div>
                  <div style={{maxHeight:150,overflowY:"auto"}}>
                    {items.map((d,i)=>(
                      <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
                        <span style={{color:"#94a3b8"}}>{d.inv} · {d.serial}</span>
                        <span style={{color:d.sold?"#22d3a0":"#f59e0b",fontWeight:600}}>{d.sold?"SOLD":"ACTIVE"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ════════════════════ INVENTORY TAB ════════════════════ */}
        {tab==="inventory" && (
          <div>
            <div style={{display:"flex",gap:12,marginBottom:20,flexWrap:"wrap",alignItems:"center"}}>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search machine, inv, serial…"
                style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:8,padding:"8px 14px",color:"#e2e8f0",fontSize:13,width:240,outline:"none"}}/>
              {[["Location",locations,locFilter,setLocFilter],
                ["Age",["All",...AGE_ORDER],ageFilter,setAgeFilter],
                ["Status",["All","Sold","Unsold"],soldFilter,setSoldFilter],
                ["Unsold Aging",["All",...UBUCKET_ORDER],uBucketFilter,setUBucketFilter],
              ].map(([label,opts,val,setter])=>(
                <select key={label} value={val} onChange={e=>setter(e.target.value)}
                  style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:8,padding:"8px 14px",color:"#e2e8f0",fontSize:13,cursor:"pointer",outline:"none"}}>
                  {opts.map(o=><option key={o} value={o}>{o==="All"?`All ${label}s`:UBUCKET_LABELS[o]||AGE_LABELS[o]||o}</option>)}
                </select>
              ))}
              <span style={{fontSize:12,color:"#64748b",marginLeft:"auto"}}>{filtered.length} units shown</span>
            </div>

            <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,overflow:"hidden"}}>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                  <thead>
                    <tr style={{background:"#0b1120",borderBottom:"2px solid #1e3a5f"}}>
                      {[["inv","INV"],["machine","Machine"],["yom","YOM"],["loc","Location"],["serial","Serial"],["landed","Landed"],
                        ["res","Reserve"],["ach","Achieved"],["var","Var %"],["days","Days Sold"],["sitting","Days Sitting"],["age","Age"],["sold","Status"]
                      ].map(([col,label])=>(
                        <th key={col} onClick={()=>toggleSort(col)}
                          style={{padding:"12px 14px",textAlign:"left",color:"#64748b",fontWeight:600,fontSize:11,textTransform:"uppercase",letterSpacing:"0.5px",cursor:"pointer",userSelect:"none",whiteSpace:"nowrap"}}>
                          {label}<SortIcon col={col}/>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.map((d,i)=>{
                      const sittingColor = d.sold ? "#475569" :
                        !d.sitting ? "#475569" :
                        d.sitting > 90 ? "#ef4444" : d.sitting > 60 ? "#f97316" : d.sitting > 30 ? "#f59e0b" : "#22d3a0";
                      return (
                        <tr key={i} onClick={()=>setSelectedRow(selectedRow?.wh===d.wh?null:d)}
                          style={{borderBottom:"1px solid #1e293b",cursor:"pointer",background:selectedRow?.wh===d.wh?"#1e3a5f":i%2===0?"#131e30":"#0f1a2b",transition:"background 0.15s"}}>
                          <td style={{padding:"11px 14px",fontWeight:700,color:"#f59e0b"}}>{d.inv}</td>
                          <td style={{padding:"11px 14px",color:"#e2e8f0"}}>{d.machine}</td>
                          <td style={{padding:"11px 14px",color:"#94a3b8"}}>{d.yom}</td>
                          <td style={{padding:"11px 14px"}}>
                            <span style={{background:(LOC_COLORS[d.loc]||"#64748b")+"22",color:LOC_COLORS[d.loc]||"#94a3b8",padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>{d.loc}</span>
                          </td>
                          <td style={{padding:"11px 14px",color:"#64748b",fontFamily:"monospace",fontSize:12}}>{d.serial}</td>
                          <td style={{padding:"11px 14px",color:"#94a3b8"}}>{d.landed||"—"}</td>
                          <td style={{padding:"11px 14px",color:"#e2e8f0",textAlign:"right"}}>{fmt(d.res)}</td>
                          <td style={{padding:"11px 14px",color:d.ach?"#e2e8f0":"#475569",textAlign:"right"}}>{fmt(d.ach)}</td>
                          <td style={{padding:"11px 14px",textAlign:"right",color:d.var==null?"#475569":d.var>=0?"#22d3a0":"#ef4444",fontWeight:700}}>{pct(d.var)}</td>
                          <td style={{padding:"11px 14px",textAlign:"right",color:d.days?(d.days>90?"#ef4444":d.days>60?"#f97316":"#22d3a0"):"#475569"}}>{d.days??"—"}</td>
                          <td style={{padding:"11px 14px",textAlign:"right"}}>
                            {d.sold ? <span style={{color:"#475569"}}>—</span> :
                              d.sitting != null ?
                                <span style={{background:sittingColor+"22",color:sittingColor,padding:"2px 10px",borderRadius:20,fontWeight:700,fontSize:12}}>{d.sitting}d</span>
                                : <span style={{color:"#475569"}}>No date</span>
                            }
                          </td>
                          <td style={{padding:"11px 14px"}}>
                            <span style={{background:AGE_COLORS[d.age]+"22",color:AGE_COLORS[d.age],padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>{AGE_LABELS[d.age]||d.age}</span>
                          </td>
                          <td style={{padding:"11px 14px"}}>
                            <span style={{background:d.sold?"#22d3a022":"#f59e0b22",color:d.sold?"#22d3a0":"#f59e0b",padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>{d.sold?"SOLD":"ACTIVE"}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedRow && (
              <div style={{background:"#131e30",border:"1px solid #1e3a5f",borderRadius:14,padding:24,marginTop:16,display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
                <div style={{gridColumn:"1 / -1",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <div style={{fontSize:16,fontWeight:700,color:"#f59e0b"}}>{selectedRow.inv} — {selectedRow.machine}</div>
                  <button onClick={()=>setSelectedRow(null)} style={{background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:18}}>✕</button>
                </div>
                {[["WH Code",selectedRow.wh],["Serial",selectedRow.serial],["YOM",selectedRow.yom],["Location",selectedRow.loc],
                  ["Landed",selectedRow.landed||"—"],
                  ["Days Sitting", selectedRow.sold ? "Sold" : selectedRow.sitting != null ? selectedRow.sitting+"d" : "No landed date"],
                  ["Auction",selectedRow.auction||"—"],["Status",selectedRow.sold?"SOLD":"ACTIVE"]
                ].map(([k,v])=>(
                  <div key={k} style={{background:"#0b1120",borderRadius:8,padding:"10px 14px"}}>
                    <div style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.5px"}}>{k}</div>
                    <div style={{fontSize:14,fontWeight:600,color: k==="Days Sitting" && !selectedRow.sold && selectedRow.sitting>90 ? "#ef4444" : "#e2e8f0",marginTop:3}}>{v}</div>
                  </div>
                ))}
                {[["Reserve",fmt(selectedRow.res)],["Cost (USD)",fmtUSD(selectedRow.usd)],["Expenses",fmt(selectedRow.exp)],["Achieved",fmt(selectedRow.ach)]].map(([k,v])=>(
                  <div key={k} style={{background:"#0b1120",borderRadius:8,padding:"10px 14px"}}>
                    <div style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.5px"}}>{k}</div>
                    <div style={{fontSize:14,fontWeight:600,color:"#e2e8f0",marginTop:3}}>{v}</div>
                  </div>
                ))}
                <div style={{background:"#0b1120",borderRadius:8,padding:"10px 14px"}}>
                  <div style={{fontSize:11,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.5px"}}>Variance vs Reserve</div>
                  <div style={{fontSize:18,fontWeight:800,color:selectedRow.var==null?"#475569":selectedRow.var>=0?"#22d3a0":"#ef4444",marginTop:3}}>{pct(selectedRow.var)}</div>
                </div>
                {selectedRow.notes&&(
                  <div style={{gridColumn:"1 / -1",background:"#1e293b",borderRadius:8,padding:"10px 14px",borderLeft:"3px solid #f59e0b"}}>
                    <div style={{fontSize:11,color:"#64748b",marginBottom:4}}>NOTES</div>
                    <div style={{fontSize:13,color:"#fbbf24"}}>{selectedRow.notes}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}