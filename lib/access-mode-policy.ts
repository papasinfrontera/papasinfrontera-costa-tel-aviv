import type {VisitorSession} from "./visitor-session-policy";

export type SiteAccessMode = {demo:boolean; revision:number};
export type VisitorAccess =
  | {mode:"demo"; accepted:true; analytics:false; revision:number}
  | {mode:"registered"; accepted:false}
  | ({mode:"registered"} & VisitorSession);

export function parseAccessMode(value:unknown):SiteAccessMode {
  if(!value||typeof value!=="object")throw Error("Access configuration unavailable");
  const mode=value as Partial<SiteAccessMode>;
  if(typeof mode.demo!=="boolean"||typeof mode.revision!=="number"||!Number.isSafeInteger(mode.revision)||mode.revision<1)throw Error("Access configuration unavailable");
  return {demo:mode.demo,revision:mode.revision};
}

export function resolveVisitorAccess(mode:SiteAccessMode, visitor:VisitorSession|null):VisitorAccess {
  if(mode.demo)return {mode:"demo",accepted:true,analytics:false,revision:mode.revision};
  if(visitor?.accepted===true&&Number.isFinite(visitor.remaining_ms)&&visitor.remaining_ms>0)return {mode:"registered",...visitor};
  return {mode:"registered",accepted:false};
}

export function demoNoticeKey(revision:number){return "cta-demo-notice-v1:"+revision;}
