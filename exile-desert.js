/* Standalone desert environment. No changes to cinema globals.
 * Call CinemaExileDesert.create(THREE, {x, y, z, rotation}) and add result.group to scene.
 * Geometry uses local Y-up coordinates; road entrance is at z=0.
 */
(function(root){
  "use strict";
  function create(T, options = {}) {
    if (!T || !T.Group) throw new TypeError("THREE is required");
    const group = new T.Group();
    group.name = "exile-desert";
    group.position.set(options.x ?? 0, options.y ?? 0, options.z ?? 0);
    group.rotation.y = options.rotation ?? 0;
    const sand = new T.MeshStandardMaterial({color:0xb79a70, roughness:1});
    const stone = new T.MeshStandardMaterial({color:0x75634e, roughness:1});
    const track = new T.MeshStandardMaterial({color:0x927b5b, roughness:1});
    let seed = 118;
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
    function mesh(geo, mat, x,y,z){
      const m = new T.Mesh(geo,mat); m.position.set(x,y,z); m.receiveShadow=true; group.add(m); return m;
    }
    mesh(new T.BoxGeometry(44,.4,60),sand,0,-.2,30);
    mesh(new T.BoxGeometry(5,.04,48),track,0,.02,24);
    for(let i=0;i<55;i++){
      const x=(rand()-.5)*40,z=3+rand()*54;
      if(Math.abs(x)<4)continue;
      const s=.15+rand()*1.1;
      const rock=mesh(new T.DodecahedronGeometry(s,0),stone,x,s*.25,z);
      rock.scale.set(1,.35+rand()*.45,.8+rand());
      rock.rotation.y=rand()*Math.PI*2;
    }
    for(let i=0;i<12;i++){
      const x=(i%2?1:-1)*(14+rand()*5),z=8+rand()*45;
      const dune=mesh(new T.SphereGeometry(3+rand()*3,20,10),sand,x,-.2,z);
      dune.scale.set(1.3,.24,1);
    }
    const entrance = new T.Vector3(0,0,0);
    const elevatorSite = new T.Vector3(0,0,48);
    return {group, entrance, elevatorSite, width:44, length:60};
  }
  root.CinemaExileDesert = Object.freeze({create});
})(globalThis);
