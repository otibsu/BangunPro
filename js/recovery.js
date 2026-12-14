// Versioned, portable local backups. Cloud membership and account tokens are not included.
import {uid} from './model.js';
import {importValid} from './storage.js';
export const MAX_BACKUP_BYTES=10*1024*1024;
export function backupData(data){return {format:'bangunpro-backup',version:1,createdAt:new Date().toISOString(),active:data.active,projects:structuredClone(data.projects)};}
export function validWorkspace(data){return !!data&&Array.isArray(data.projects)&&data.projects.length>0&&data.projects.length<=250&&data.projects.every(p=>importValid(p))&&new Set(data.projects.map(p=>p.id)).size===data.projects.length;}
export function parseBackup(raw){if(typeof raw!=='string'||new TextEncoder().encode(raw).length>MAX_BACKUP_BYTES)throw Error('Cadangan maksimal 10 MB.');const b=JSON.parse(raw);if(b?.format!=='bangunpro-backup'||b.version!==1||!validWorkspace(b))throw Error('Cadangan BangunPro tidak valid.');return b;}
export function mergeBackup(current,backup){if(!validWorkspace(backup))throw Error('Cadangan tidak valid.');const copies=backup.projects.map(p=>({...structuredClone(p),id:uid()}));if(current.projects.length+copies.length>250)throw Error('Maksimum 250 proyek lokal.');return {projects:[...current.projects,...copies],active:copies[0].id};}
