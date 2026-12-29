import {parentPort} from 'node:worker_threads'
import {transition} from './rules.js'
parentPort.on('message',job=>{
 try{parentPort.postMessage(transition(job))}
 catch{parentPort.postMessage(null)}
})
