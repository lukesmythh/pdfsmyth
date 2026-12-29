export interface EnginePart {name:string;size:number}
export interface EngineManifest {size:number;parts:EnginePart[]}
export function validateManifest(manifest:unknown,filename:string):EngineManifest;
export function downloadEngineAsset(url:string|URL,options?:{expected?:number;version?:string;onBytes?:(n:number)=>void;onRetry?:(n:number)=>void;fetcher?:typeof fetch;cacheStorage?:CacheStorage;idleMs?:number;totalMs?:number;attempts?:number}):Promise<Blob>;
export function pruneEngineCaches(version:string,storage?:CacheStorage):Promise<void>;
