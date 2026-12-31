import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./keys.js";$run.rule=3;export const local=true
export const schema={prevFocus:'button',nextFocus:'button',shift:'button',down:'button',up:'button',left:'button',right:'button',esc:'button',tab:'button',prior:'button',back:'button',forward:'button',enter:'button',focus:'button',check:'button',hold:'button'}
export const starts={prevFocus:'BracketLeft',nextFocus:'BracketRight',shift:['ShiftLeft','ShiftRight'],down:'ArrowDown',up:'ArrowUp',left:'ArrowLeft',right:'ArrowRight',esc:'Escape',tab:'KeyT',prior:'Mouse3',back:'Backspace',forward:'Mouse4',enter:'Enter',focus:'Slash',check:'Space',hold:'KeyB'}

;$run.rule=2;$module("mods/hotmesh/keys.js",$m,{"game":true});
