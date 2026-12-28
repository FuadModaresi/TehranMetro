import { describe, expect, it } from 'vitest';
import { lines, nearest, route, searchStations, stations, validateGraph } from '../metro';
import graph from '../../data/graph.json';
import { norm } from '../metro';
const id=(name:string)=>stations.find(s=>s.names.en.toLowerCase()===name.toLowerCase())!.id;
describe('Tehran Metro graph',()=>{
 it('loads a substantial structured network and validates coordinates/topology',()=>{expect(stations.length).toBeGreaterThan(140);expect(lines).toHaveLength(7);expect(validateGraph()).toEqual([])});
 it('searches English and Persian station names',()=>{expect(searchStations('Tajrish')[0].id).toBe(id('Tajrish'));expect(searchStations('تجریش')[0].id).toBe(id('Tajrish'))});
 it('searches source aliases stored as alias-to-station ID mappings',()=>{const sample=Object.entries((graph as any).aliases).find(([alias,stationId])=>{const s=stations.find(x=>x.id===stationId);return s&&norm(alias)!==norm(s.names.en)&&norm(alias)!==norm(s.names.fa)});expect(sample).toBeDefined();expect(searchStations(sample![0])[0].id).toBe(sample![1])});
 it('finds a direct route along one line',()=>{const j=route(id('Tajrish'),id('Gheytariyeh'));expect(j).not.toBeNull();expect(j!.transfers).toBe(0);expect(j!.stops).toBeGreaterThan(0)});
 it('routes between lines using the structured graph',()=>{const j=route(id('Tajrish'),id('Farhangsara'));expect(j).not.toBeNull();expect(j!.transfers).toBeGreaterThan(0);expect(j!.steps.some((s,i,a)=>i>0&&s.line.id!==a[i-1].line.id)).toBe(true)});
 it('returns no journey when a station is not in the routable graph',()=>{expect(route(id('Tajrish'),'not-a-station')).toBeNull()});
 it('ranks nearest stations by actual coordinate distance',()=>{const s=stations[0];expect(nearest(s.location,1)[0].station.id).toBe(s.id)});
});
