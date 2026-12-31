import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./investigator.js";$run.rule=3;const gear=JSON.stringify({wear:[
 {kind:'top',tone:'#59544e',fabric:'ribbed',neck:'high',hem:.98,fit:.15,sleeve:'long'},
 {kind:'legs',tone:'#292931',fabric:'canvas',hem:.13,fit:.31,dirt:.23,crease:true},
 {kind:'shoes',like:'work boot',tone:'#382c26',tone2:'#181617',trim:'#776047'},
 {kind:'top',tone:'#282d33',trim:'#504d49',collar:'notch',collarTone:'#333638',neck:'v',open:.32,sleeve:'long',hem:'thigh',seams:'yoke',cuff:'band',close:'buttons',closeTone:'#ad905c',fabric:'canvas',dirt:.16,wet:.18,fit:.46},
 {kind:'belt',at:'hip',tone:'#493426',matter:'leather',trim:'#b19763',tie:'buckle',wide:.056},
 {kind:'gloves',tone:'#282324',matter:'leather'}],also:[{like:'tool belt',on:'hips',tone:'#4a392d'}]})
export function outfit(body){if(body.avatar.wears[0]!==gear)body.avatar.wears=[gear]}

;$run.rule=2;$module("investigator.js",$m,{"game":true});
