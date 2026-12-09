import {createCipheriv,createDecipheriv,randomBytes} from 'node:crypto';
function key(){
 const text=process.env.HOMEWORK_ENCRYPTION_KEY||'';
 if(!/^[a-f0-9]{64}$/i.test(text))throw Error('服务端尚未配置密钥保护');
 return Buffer.from(text,'hex');
}
export function seal(value){
 const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key(),iv);
 return Buffer.concat([iv,cipher.update(value,'utf8'),cipher.final(),cipher.getAuthTag()]).toString('base64');
}
export function unseal(value){
 const bytes=Buffer.from(value,'base64'),cipher=createDecipheriv('aes-256-gcm',key(),bytes.subarray(0,12));
 cipher.setAuthTag(bytes.subarray(-16));
 return Buffer.concat([cipher.update(bytes.subarray(12,-16)),cipher.final()]).toString();
}
