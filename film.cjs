// Same Guided demo as the interactive app. Raw frames to the FFmpeg pipeline in Methods.md.
const {demoFrame}=require('./view.js'),sharp=require('sharp');
(async()=>{for(let f=0;f<2184;f++){
 const frame=await sharp(Buffer.from(demoFrame(f/24)),{density:108}).resize(1920,1080).removeAlpha().raw().toBuffer();
 if(!process.stdout.write(frame))await new Promise(ok=>process.stdout.once('drain',ok));
}})();
