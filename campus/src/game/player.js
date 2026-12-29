// The account display name is a live default. An empty override follows the account.
export function playerName(value){
 if(typeof value!=='string'||/[<>\p{Cc}\p{Cf}\p{Cs}]/u.test(value))return ''
 const clean=value.normalize('NFC').trim().replace(/\s+/gu,' ')
 return clean.length<=16&&/[\p{L}\p{N}\p{So}]/u.test(clean)?clean:''
}
export function accountName(value){
 return playerName(value)||playerName(typeof value==='string'?value.trim().slice(0,16):'')||'校长'
}
