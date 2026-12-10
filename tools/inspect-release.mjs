import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';

const [file, repo, tag] = process.argv.slice(2);
if (!file || !repo || !tag || !/^[A-Za-z0-9_.-]+$/.test(repo) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(tag) || repo==='.' || repo==='..') {
  console.error('Uso: node tools/inspect-release.mjs "C:\\caminho\\arquivo.exe" nome-do-repositorio v1.0.0');
  process.exit(1);
}
try {
  const name=path.basename(file);
  if(!/^[A-Za-z0-9_-][A-Za-z0-9._-]*\.(exe|msi|zip)$/.test(name)||name.length>180)throw Error('Nome ASCII inválido; extensões aceitas: .exe, .msi, .zip.');
  const before=await stat(file);
  if(!before.isFile()||before.size<1||before.size>=2147483648)throw Error('Selecione um arquivo regular com tamanho entre 1 byte e menos de 2 GiB.');
  const hash=createHash('sha256');let bytes=0;
  for await(const chunk of createReadStream(file)){bytes+=chunk.length;hash.update(chunk)}
  const after=await stat(file);
  if(bytes!==before.size||after.size!==before.size||after.mtimeMs!==before.mtimeMs)throw Error('Arquivo modificado durante o cálculo; tente novamente.');
  console.log(JSON.stringify({version:tag,fileName:name,sizeBytes:bytes,sha256:hash.digest('hex'),downloadUrl:'https://github.com/glapinski2021-ux/'+repo+'/releases/download/'+tag+'/'+name},null,2));
  console.error('Somente inspeção local. Nenhum upload ou cadastro foi realizado. A URL só funcionará após publicação manual.');
} catch(e){console.error(e.message);process.exitCode=1}
