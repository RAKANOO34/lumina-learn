const serverless=require('serverless-http');
const {app,ready}=require('../../server.js');
const handler=serverless(app,{binary:['application/vnd.android.package-archive']});
exports.handler=async(event,context)=>{await ready;return handler(event,context)};
