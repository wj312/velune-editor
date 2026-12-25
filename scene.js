importScripts('ort.wasm.min.js');
let session;
onmessage=async ({data})=>{
 try{
  ort.env.wasm.numThreads=1;
  ort.env.wasm.wasmPaths=new URL(".", self.location.href).href;
  const {input,face}=data;
  if(face==="portrait"){
    const net=await ort.InferenceSession.create("modnet.onnx",{executionProviders:["wasm"]});
    const tensor=new ort.Tensor("float32",input,[1,3,data.height,data.width]);
    const result=await net.run({[net.inputNames[0]]:tensor});
    const alpha=result[net.outputNames[0]].data;
    postMessage(alpha,[alpha.buffer]);return;
  }
  if(face==="depth"){
    const net=await ort.InferenceSession.create("depth.onnx",{executionProviders:["wasm"]});
    const depth=await net.run({pixel_values:new ort.Tensor("float32",input,[1,3,336,336])});
    const values=depth[net.outputNames[0]].data;
    postMessage(values,[values.buffer]);return;
  }
  if(face){
    const detector=await ort.InferenceSession.create("assets/face.onnx",{executionProviders:["wasm"]});
    const predictions=await detector.run({input:new ort.Tensor("float32",input,[1,3,640,640])});
    const result=new Float32Array(8400*16);
    let pos=0;
    for(const key of detector.outputNames){const a=predictions[key].data;result.set(a,pos);pos+=a.length}
    postMessage(result,[result.buffer]);return;
  }
  session ??= await ort.InferenceSession.create('assets/scene.onnx',{executionProviders:['wasm']});
  const out=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',input,[1,3,512,512])});
  const {data:values,dims}=out[session.outputNames[0]];
  const n=dims[2]*dims[3], labels=new Uint8Array(n);
  for(let c=1;c<dims[1];c++) for(let i=0;i<n;i++)
    if(values[c*n+i]>values[labels[i]*n+i]) labels[i]=c;
  postMessage(labels,[labels.buffer]);
 }catch(err){postMessage(String(err))}
};
