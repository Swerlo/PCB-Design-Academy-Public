import React from "react";
import styles from "./MarkdownArticle.module.css";
function inline(text:string){
 const parts=text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
 return parts.map((part,i)=>{
  if(part.startsWith("`")&&part.endsWith("`")) return <code key={i}>{part.slice(1,-1)}</code>;
  if(part.startsWith("**")&&part.endsWith("**")) return <strong key={i}>{part.slice(2,-2)}</strong>;
  if(part.startsWith("*")&&part.endsWith("*")) return <em key={i}>{part.slice(1,-1)}</em>;
  return <React.Fragment key={i}>{part}</React.Fragment>;
 });
}
export default function MarkdownArticle({content}:{content:string}){
 const lines=content.replace(/\r/g,"").split("\n");
 const out:React.ReactNode[]=[]; let i=0;
 while(i<lines.length){
  const line=lines[i];
  if(!line.trim()){i++;continue;}
  if(line.startsWith("```")){const lang=line.slice(3).trim();i++;const code:string[]=[];while(i<lines.length&&!lines[i].startsWith("```"))code.push(lines[i++]);i++;out.push(<pre className={styles.code} key={out.length}><small>{lang||"CODE"}</small><code>{code.join("\n")}</code></pre>);continue;}
  if(/^#{1,4} /.test(line)){const level=line.match(/^#+/)?.[0].length||2;const value=inline(line.replace(/^#{1,4} /,""));out.push(level===1?<h1 key={out.length}>{value}</h1>:level===2?<h2 key={out.length}>{value}</h2>:<h3 key={out.length}>{value}</h3>);i++;continue;}
  if(line.trim().startsWith("|")){const rows:string[][]=[];while(i<lines.length&&lines[i].trim().startsWith("|")){const cells=lines[i].trim().replace(/^\||\|$/g,"").split("|").map(x=>x.trim());if(!cells.every(x=>/^:?-{3,}:?$/.test(x)))rows.push(cells);i++;}out.push(<div className={styles.tableWrap} key={out.length}><table><tbody>{rows.map((r,ri)=><tr key={ri}>{r.map((c,ci)=>ri===0?<th key={ci}>{inline(c)}</th>:<td key={ci}>{inline(c)}</td>)}</tr>)}</tbody></table></div>);continue;}
  if(/^[-*] /.test(line)){const items:string[]=[];while(i<lines.length&&/^[-*] /.test(lines[i]))items.push(lines[i++].replace(/^[-*] /,""));out.push(<ul key={out.length}>{items.map((v,j)=><li key={j}>{inline(v)}</li>)}</ul>);continue;}
  if(/^\d+[.)] /.test(line)){const items:string[]=[];while(i<lines.length&&/^\d+[.)] /.test(lines[i]))items.push(lines[i++].replace(/^\d+[.)] /,""));out.push(<ol key={out.length}>{items.map((v,j)=><li key={j}>{inline(v)}</li>)}</ol>);continue;}
  if(line.startsWith("> ")){out.push(<blockquote key={out.length}>{inline(line.slice(2))}</blockquote>);i++;continue;}
  if(/^---+$/.test(line.trim())){out.push(<hr key={out.length}/>);i++;continue;}
  const p=[line.trim()];i++;while(i<lines.length&&lines[i].trim()&&!/^#{1,4} |^[-*] |^\d+[.)] |^> |^\|/.test(lines[i])&&!lines[i].startsWith("```"))p.push(lines[i++].trim());out.push(<p key={out.length}>{inline(p.join(" "))}</p>);
 }
 return <article className={styles.article}>{out}</article>;
}