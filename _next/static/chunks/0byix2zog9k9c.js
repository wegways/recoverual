(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,61270,e=>{e.v(function(t,i){return e.b(t,"static/chunks/turbopack-worker-0sjn--fhq~1cg.js",["static/chunks/0o7_u69fp.oyx.js","static/chunks/turbopack-0c0quapqkg7l9.js"],i)})},51748,e=>{"use strict";var t=e.i(43476),i=e.i(71645),r=e.i(90072),a=e.i(8560);let n={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var o=r;class s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let l=new o.OrthographicCamera(-1,1,1,-1,0,1);class u extends o.BufferGeometry{constructor(){super(),this.setAttribute("position",new o.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new o.Float32BufferAttribute([0,2,0,0,2,0],2))}}let d=new u;class c{constructor(e){this._mesh=new o.Mesh(d,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class f extends s{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof r.ShaderMaterial?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=r.UniformsUtils.clone(e.uniforms),this.material=new r.ShaderMaterial({name:void 0!==e.name?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new c(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class h extends s{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r,a,n=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0),this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),o.buffers.stencil.setFunc(n.ALWAYS,r,0xffffffff),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(n.EQUAL,1,0xffffffff),o.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),o.buffers.stencil.setLocked(!0)}}class m extends s{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class p{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),void 0===t){const i=e.getSize(new r.Vector2);this._width=i.width,this._height=i.height,(t=new r.WebGLRenderTarget(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:r.HalfFloatType})).texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new f(n),this.copyPass.material.blending=r.NoBlending,this.clock=new r.Clock}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);-1!==t&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){void 0===e&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(!1!==r.enabled){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let t=this.renderer.getContext(),i=this.renderer.state.buffers.stencil;i.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),i.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==h&&(r instanceof h?i=!0:r instanceof m&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(void 0===e){let t=this.renderer.getSize(new r.Vector2);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}let v={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class g extends s{constructor(){super(),this.uniforms=r.UniformsUtils.clone(v.uniforms),this.material=new r.RawShaderMaterial({name:v.name,uniforms:this.uniforms,vertexShader:v.vertexShader,fragmentShader:v.fragmentShader}),this._fsQuad=new c(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},r.ColorManagement.getTransfer(this._outputColorSpace)===r.SRGBTransfer&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===r.LinearToneMapping?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===r.ReinhardToneMapping?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===r.CineonToneMapping?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===r.ACESFilmicToneMapping?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===r.AgXToneMapping?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===r.NeutralToneMapping?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===r.CustomToneMapping&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),!0===this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class w extends s{constructor(e,t,i=null,a=null,n=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new r.Color}render(e,t,i){let r,a,n=e.autoClear;e.autoClear=!1,null!==this.overrideMaterial&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),null!==this.clearColor&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),null!==this.clearAlpha&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),!0==this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),!0===this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),null!==this.clearColor&&e.setClearColor(this._oldClearColor),null!==this.clearAlpha&&e.setClearAlpha(r),null!==this.overrideMaterial&&(this.scene.overrideMaterial=a),e.autoClear=n}}let x={name:"VignetteShader",uniforms:{tDiffuse:{value:null},offset:{value:1},darkness:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float offset;
		uniform float darkness;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			// Eskil's vignette

			vec4 texel = texture2D( tDiffuse, vUv );
			vec2 uv = ( vUv - vec2( 0.5 ) ) * vec2( offset );
			gl_FragColor = vec4( mix( texel.rgb, vec3( 1.0 - darkness ), dot( uv, uv ) ), texel.a );

		}`};var b=e.i(8276),S=e.i(75893),M=e.i(75681),C=e.i(70745);let y=(e,t,i=400)=>{let a=new r.ShaderMaterial({side:r.BackSide,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new r.Color(e)},bottomColor:{value:new r.Color(t)},gradientScale:{value:110},gradientOffset:{value:0}},vertexShader:`
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform float gradientScale;
      uniform float gradientOffset;
      varying vec3 vWorldPosition;
      void main() {
        float h = clamp(vWorldPosition.y / gradientScale + gradientOffset, 0.0, 1.0);
        gl_FragColor = vec4(mix(bottomColor, topColor, h), 1.0);
      }
    `});return new r.Mesh(new r.SphereGeometry(i,32,32),a)},T=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;class P extends s{rtA;rtB;bright=new r.ShaderMaterial({uniforms:{tDiffuse:{value:null},threshold:{value:.7},knee:{value:.05}},vertexShader:T,fragmentShader:`
      uniform sampler2D tDiffuse; uniform float threshold; uniform float knee; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
        float s = smoothstep(threshold, threshold + knee, l);
        gl_FragColor = vec4(c.rgb * s, 1.0);
      }
    `});blur=new r.ShaderMaterial({uniforms:{tDiffuse:{value:null},direction:{value:new r.Vector2},resolution:{value:new r.Vector2}},vertexShader:T,fragmentShader:`
      uniform sampler2D tDiffuse; uniform vec2 direction; uniform vec2 resolution; varying vec2 vUv;
      void main() {
        vec2 px = direction / resolution;
        vec4 sum = texture2D(tDiffuse, vUv) * 0.227027;
        sum += texture2D(tDiffuse, vUv + px * 1.3846) * 0.316216;
        sum += texture2D(tDiffuse, vUv - px * 1.3846) * 0.316216;
        sum += texture2D(tDiffuse, vUv + px * 3.2308) * 0.070270;
        sum += texture2D(tDiffuse, vUv - px * 3.2308) * 0.070270;
        gl_FragColor = sum;
      }
    `});combine=new r.ShaderMaterial({uniforms:{tDiffuse:{value:null},tBloom:{value:null},strength:{value:1}},vertexShader:T,fragmentShader:`
      uniform sampler2D tDiffuse; uniform sampler2D tBloom; uniform float strength; varying vec2 vUv;
      void main() {
        vec4 base = texture2D(tDiffuse, vUv);
        vec3 bloom = texture2D(tBloom, vUv).rgb;
        gl_FragColor = vec4(base.rgb + bloom * strength, base.a);
      }
    `});quad=new c;radius;iterations;resolution;constructor(e,{iterations:t=2,resolution:i=.5}={}){super(),this.iterations=t,this.resolution=i,this.rtA=new r.WebGLRenderTarget(1,1,{depthBuffer:!1}),this.rtB=new r.WebGLRenderTarget(1,1,{depthBuffer:!1}),this.radius=e.radius,this.setConfig(e)}setConfig(e){this.bright.uniforms.threshold.value=e.threshold,this.combine.uniforms.strength.value=e.strength,this.radius=e.radius}get strengthValue(){return this.combine.uniforms.strength.value}setSize(e,t){let i=Math.max(1,Math.floor(e*this.resolution)),r=Math.max(1,Math.floor(t*this.resolution));this.rtA.setSize(i,r),this.rtB.setSize(i,r),this.blur.uniforms.resolution.value.set(i,r)}render(e,t,i){this.bright.uniforms.tDiffuse.value=i.texture,this.quad.material=this.bright,e.setRenderTarget(this.rtA),this.quad.render(e),this.quad.material=this.blur;let r=this.resolution/.5,a=1===this.iterations?Math.sqrt(5):1;for(let t=0;t<this.iterations;t+=1){let i=this.radius*(t+1)*r*a;this.blur.uniforms.tDiffuse.value=this.rtA.texture,this.blur.uniforms.direction.value.set(i,0),e.setRenderTarget(this.rtB),this.quad.render(e),this.blur.uniforms.tDiffuse.value=this.rtB.texture,this.blur.uniforms.direction.value.set(0,i),e.setRenderTarget(this.rtA),this.quad.render(e)}this.combine.uniforms.tDiffuse.value=i.texture,this.combine.uniforms.tBloom.value=this.rtA.texture,this.quad.material=this.combine,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.rtA.dispose(),this.rtB.dispose(),this.bright.dispose(),this.blur.dispose(),this.combine.dispose(),this.quad.dispose()}}var R=e.i(9536);let _=(e,t,i)=>{let a=new r.CylinderGeometry(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,!0),n=new r.BufferGeometry;n.setAttribute("position",new r.Float32BufferAttribute((e=>{let t=e.getAttribute("position"),i=e.getIndex();if(!i)throw Error("containment field: expected an indexed cylinder");let r=new Map,a=new Int32Array(t.count);for(let e=0;e<t.count;e+=1){let i=`${t.getX(e)},${t.getY(e)},${t.getZ(e)}`,n=r.get(i);void 0===n&&(n=r.size,r.set(i,n)),a[e]=n}let n=r.size,o=new Set,s=[];for(let r of e.groups.length?e.groups:[{start:0,count:i.count}])for(let e=r.start,l=r.start+r.count;e<l;e+=3)for(let r=0;r<3;r+=1){let l=i.getX(e+r),u=i.getX(e+(r+1)%3),d=a[l],c=a[u],f=d<c?d*n+c:c*n+d;o.has(f)||(o.add(f),s.push(t.getX(l),t.getY(l),t.getZ(l)),s.push(t.getX(u),t.getY(u),t.getZ(u)))}return new Float32Array(s)})(a),3)),a.dispose();let o=n.attributes.position.count,s=new Float32Array(o),l=new Float32Array(o),u=(0,R.createRandom)(0x1352778);for(let e=0;e<o;e+=2){let t=u();s[e]=t,s[e+1]=t,l[e]=0,l[e+1]=1}n.setAttribute("aSeed",new r.BufferAttribute(s,1)),n.setAttribute("aEnd",new r.BufferAttribute(l,1));let d={value:1},c={value:0},f=new r.LineBasicMaterial({color:t,transparent:!0,opacity:e.opacity,depthWrite:!1});f.onBeforeCompile=t=>{t.uniforms.uFieldHeight={value:e.height},t.uniforms.uBuild=d,t.uniforms.uTime=c,t.uniforms.uAccent={value:new r.Color(i)},t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>\nvarying float vFieldFade;\nvarying float vLineT;\nvarying float vBuildD;\nvarying float vFieldT;\nvarying float vSeed;\nuniform float uFieldHeight;\nuniform float uBuild;\nattribute float aSeed;\nattribute float aEnd;").replace("#include <begin_vertex>","#include <begin_vertex>\n	float fieldT = position.y / uFieldHeight + 0.5;\n	vFieldFade = pow(clamp(sin(fieldT * 3.14159265), 0.0, 1.0), 1.5);\n	float bThr = 0.8 * (0.45 * fieldT + 0.55 * aSeed);\n	vBuildD = clamp((uBuild - bThr) / 0.2, 0.0, 1.0);\n	vLineT = aEnd;\n	vFieldT = fieldT;\n	vSeed = aSeed;"),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>\nvarying float vFieldFade;\nvarying float vLineT;\nvarying float vBuildD;\nvarying float vFieldT;\nvarying float vSeed;\nuniform vec3 uAccent;\nuniform float uTime;").replace("vec4 diffuseColor = vec4( diffuse, opacity );","float bDraw = vBuildD * 1.25;\nfloat bA = (1.0 - smoothstep(bDraw - 0.25, bDraw, vLineT)) * smoothstep(0.0, 0.06, vBuildD);\nfloat bPulse = vBuildD * (1.0 - vBuildD) * 4.0;\nfloat impRing = pow(0.5 + 0.5 * sin(vFieldT * 4.0 - uTime * 0.9), 24.0);\nfloat impFlash = pow(0.5 + 0.5 * sin(uTime * 0.8 + vSeed * 97.0), 36.0);\nfloat imp = min(1.0, impRing + impFlash) * vBuildD;\nfloat accentMix = max(bPulse * 0.85, imp * 0.9);\nvec4 diffuseColor = vec4( mix(diffuse, uAccent, accentMix), opacity * vFieldFade * bA * (1.0 + bPulse * 1.5 + imp * 2.0) );")};let h=new r.LineSegments(n,f);return h.position.y=e.centerY,{lines:h,uBuild:d,uTime:c}},A=`
  uniform float uSize;
  uniform float uScale;
  varying float vDepth;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (uScale / -mv.z);
  }
`,F=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uDispersion;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  varying float vDepth;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    vec2 off = vec2(uDispersion, -uDispersion);
    float aR = smoothstep(0.5, 0.08, length(uv + off));
    float aG = smoothstep(0.5, 0.08, length(uv));
    float aB = smoothstep(0.5, 0.08, length(uv - off));
    float a = max(aR, max(aG, aB));
    if (a < 0.02) discard;
    vec3 col = uColor * vec3(aR, aG, aB);
    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    col = mix(col, uFogColor, fog);
    gl_FragColor = vec4(col, a * uOpacity * (1.0 - fog * 0.6));
  }
`,D=(e,t,i)=>{let a=(0,R.createRandom)(e.seed),n=e.count,o=new Float32Array(3*n),s=new Float32Array(3*n),l=new Float32Array(n),u=new Float32Array(n),d=new Float32Array(n);for(let t=0;t<n;t+=1)o[3*t]=(2*a()-1)*e.spread,o[3*t+1]=a()*e.height,o[3*t+2]=(2*a()-1)*e.spread,s.set(o.subarray(3*t,3*t+3),3*t),l[t]=.03+.09*a(),u[t]=a()*Math.PI*2,d[t]=.3+.9*a();let c=new r.BufferGeometry,f=new r.BufferAttribute(s,3);c.setAttribute("position",f);let h=new r.ShaderMaterial({uniforms:{uColor:{value:new r.Color(t)},uOpacity:{value:e.opacity},uSize:{value:e.size},uScale:{value:500},uDispersion:{value:e.dispersion},uFogColor:{value:new r.Color(i.color)},uFogNear:{value:i.near},uFogFar:{value:i.far}},vertexShader:A,fragmentShader:F,transparent:!0,depthWrite:!1});return{points:new r.Points(c,h),update:t=>{for(let i=0;i<n;i+=1){let r=(o[3*i+1]+t*l[i])%e.height;r<0&&(r+=e.height),s[3*i]=o[3*i]+Math.sin(.08*t+u[i])*d[i],s[3*i+1]=r,s[3*i+2]=o[3*i+2]+Math.cos(.065*t+u[i])*d[i]}f.needsUpdate=!0},resize:e=>{h.uniforms.uScale.value=.5*e}}};var B=e.i(14058);let E=e=>Math.ceil(Math.sqrt(e)),G=e=>{let t=(32768&e)==0?1:-1,i=(31744&e)>>10,r=1023&e;return 0===i?6103515625e-14*t*(r/1024):31===i?0===r?1/0*t:NaN:t*2**(i-15)*(1+r/1024)},k=(e,t)=>{let{color:i,finish:a,center:n}=t,o=e.count,s=new r.SphereGeometry(.5,8,6),l=new r.InstancedBufferAttribute(new Float32Array(3*o),3);s.setAttribute("aGlow",l),t.pointerRelax&&s.setAttribute("aRelaxUv",(e=>{let t=E(e),i=new Float32Array(2*e);for(let r=0;r<e;r+=1)i[2*r]=(r%t+.5)/t,i[2*r+1]=(Math.floor(r/t)+.5)/t;return new r.InstancedBufferAttribute(i,2)})(o));let u=new r.MeshStandardMaterial({color:i,roughness:a.roughness,metalness:a.metalness});u.envMapIntensity=a.envMapIntensity;let d={uPointer:{value:new r.Vector3(0,-1e4,0)},uPointerR:{value:6},uPointerS:{value:0},uPointerTint:{value:new r.Color(0,0,0)}},c={uScan:{value:1},uScanMinY:{value:e.minY},uScanMaxY:{value:e.maxY},uScanTint:{value:new r.Color(0,0,0)}},f=t.pointerRelax?{uRelaxMap:{value:null}}:null,h={uTime:{value:0},uFlowTint:{value:new r.Color(0,0,0)},uFlowAmp:{value:0},uSynapse:{value:0}};u.customProgramCacheKey=()=>f?"particle-cloud-relax":"particle-cloud",u.onBeforeCompile=e=>{e.uniforms.uPointer=d.uPointer,e.uniforms.uPointerR=d.uPointerR,e.uniforms.uPointerS=d.uPointerS,e.uniforms.uPointerTint=d.uPointerTint,e.uniforms.uScan=c.uScan,e.uniforms.uScanMinY=c.uScanMinY,e.uniforms.uScanMaxY=c.uScanMaxY,e.uniforms.uScanTint=c.uScanTint,f&&(e.uniforms.uRelaxMap=f.uRelaxMap),e.uniforms.uTime=h.uTime,e.uniforms.uFlowTint=h.uFlowTint,e.uniforms.uFlowAmp=h.uFlowAmp,e.uniforms.uSynapse=h.uSynapse,e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nattribute vec3 aGlow;\nvarying vec3 vGlow;\nuniform vec3 uPointer;\nuniform float uPointerR;\nuniform float uPointerS;\nuniform vec3 uPointerTint;\nuniform float uScan;\nuniform float uScanMinY;\nuniform float uScanMaxY;\nuniform vec3 uScanTint;\nuniform float uTime;\nuniform vec3 uFlowTint;\nuniform float uFlowAmp;\nuniform float uSynapse;"+(f?"\nattribute vec2 aRelaxUv;\nuniform sampler2D uRelaxMap;":"")).replace("#include <begin_vertex>","#include <begin_vertex>\n	vGlow = aGlow;").replace("#include <project_vertex>",["vec4 instCenter = vec4( 0.0, 0.0, 0.0, 1.0 );","#ifdef USE_INSTANCING","  instCenter = instanceMatrix * instCenter;","#endif","vec3 wCenter = ( modelMatrix * instCenter ).xyz;","float sH = clamp( ( wCenter.y - uScanMinY ) / max( 1e-4, uScanMaxY - uScanMinY ), 0.0, 1.0 );","float sLine = uScan * 1.05;","float sDd = sLine - sH;","float sRev = clamp( sDd / 0.05, 0.0, 1.0 );","float sActive = 1.0 - step( 0.9999, uScan );","float sGlow = sActive * max( 0.0, 1.0 - sDd / 0.14 ) * step( 0.0, sDd );","vec3 scanned = transformed * sRev;","vec4 mvPosition = vec4( scanned, 1.0 );","#ifdef USE_INSTANCING","  mvPosition = instanceMatrix * mvPosition;","#endif","vec4 wPos = modelMatrix * mvPosition;","float lifePhase = wCenter.x * 0.23 + wCenter.y * 0.31 + wCenter.z * 0.17;","wPos.xyz += uFlowAmp * vec3( sin( uTime * 0.6 + lifePhase ), sin( uTime * 0.5 + lifePhase * 1.7 ), cos( uTime * 0.7 + lifePhase * 1.3 ) );","float lifeBand = 0.5 + 0.5 * sin( wCenter.y * 0.24 + wCenter.x * 0.1 - uTime * 0.5 );","vGlow += uFlowTint * ( lifeBand * lifeBand * lifeBand );",...f?["vec4 rel = texture2D( uRelaxMap, aRelaxUv );","wPos.xyz += rel.xyz;","vGlow = max( vGlow, uPointerTint * rel.w );"]:["vec3 toC = wCenter - uPointer;","float pd = length( toC );","float pInf = max( 0.0, 1.0 - pd / uPointerR );","wPos.xyz += normalize( toC + vec3( 1e-4 ) ) * ( pInf * pInf * uPointerS );","vGlow = max( vGlow, uPointerTint * ( pInf * pInf ) * step( 0.0001, uPointerS ) );"],"vGlow = max( vGlow, uScanTint * sGlow );","if ( uSynapse > 0.0 ) {","  float synSeed = fract( sin( float( gl_InstanceID ) * 12.9898 ) * 43758.5453 );","  float synPeriod = mix( 3.0, 9.0, fract( synSeed * 7.31 ) );","  float synT = mod( uTime + synSeed * 97.0, synPeriod );","  float synFire = pow( clamp( 1.0 - synT / 0.4, 0.0, 1.0 ), 2.5 ) * step( synSeed, 0.1 );","  vGlow = max( vGlow, vec3( synFire * uSynapse ) );","}","mvPosition = viewMatrix * wPos;","gl_Position = projectionMatrix * mvPosition;"].join("\n")),e.fragmentShader=e.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vGlow;").replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\n	totalEmissiveRadiance += vGlow;")};let m=new r.InstancedMesh(s,u,0);return m.instanceMatrix=new r.InstancedBufferAttribute(e.matrices,16),m.instanceColor=new r.InstancedBufferAttribute(e.baseColors.slice(),3),m.count=o,m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,{mesh:m,basePositions:e.basePositions,baseColors:e.baseColors,flow:e.flow,baseScale:e.baseScale,bloomMask:e.bloomMask,stagger:e.stagger,radial:e.radial,tubeOffset:e.tubeOffset,glowAttribute:l,count:o,minY:e.minY,maxY:e.maxY,center:n,scatterTarget:e.scatterTarget,pointer:d,scan:c,relax:f,life:h}},U=e=>{let t=new r.Color(e);return[t.r,t.g,t.b]},L=t=>"u"<typeof Worker?(0,B.runCloudJob)(t):new Promise((i,r)=>{let a=e.r(61270)(Worker,{type:"module"});a.onmessage=e=>{a.terminate(),e.data.arrays?i(e.data.arrays):r(Error(e.data.error??"cloud worker failed"))},a.onerror=e=>{a.terminate(),r(Error(e.message||"cloud worker failed"))},a.postMessage(t)}),z=new r.Color,I=new r.Color,N=(e,t)=>{let{mesh:i,basePositions:r,baseColors:a,flow:n,baseScale:o,bloomMask:s,stagger:l,radial:u,tubeOffset:d,glowAttribute:c,count:f,minY:h,maxY:m,center:p,scatterTarget:v}=e,{pointer:g,pointerConfig:w,pointerGate:x,scatter:b,scatterConfig:S,time:M}=t,C=t.idle??null,y=t.flight??0,T=t.exit??0,P=y*y*(3-2*y),R=P>1e-4,_=t.wave??0,A=t.waveConfig??null,F=p[0],D=p[1],B=p[2],E=i.instanceMatrix.array,G=c.array;z.set(w.color);let k=z.r*w.glow,U=z.g*w.glow,L=z.b*w.glow;I.set(S.color);let N=I.r*S.glow,V=I.g*S.glow,O=I.b*S.glow,W=C?C.amplitude:0,j=C?C.speed:0,Y=C?C.relax:0,q=C?C.bigGlow:0,H=t.immediate??!1,Q=t.frameScale??1,X=-1,K=0,{radius:Z,strength:$,relax:J,returnRelax:ee}=w,{distance:et,radial:ei,stagger:er,twist:ea,drift:en,wander:eo,towardCamera:es,flight:el}=S,eu=b>1e-4,ed=Math.max(1,el.ribbons),ec=el.axisY,ef=el.zStart,eh=el.zEnd-el.zStart,em=el.radius,ep=el.bend,ev=el.bendWaves,eg=el.turn,ew=el.speed,ex=el.spread,eb=el.thickness,eS=el.vScale,eM=el.exitDistance;el.exitCurve;let eC=el.exitLift,ey=el.exitSpan,eT=2*Math.PI,eP=M*en,eR=Math.cos(eP),e_=Math.sin(eP),eA=_>1e-4&&!!v&&!!A,eF=_*_*(3-2*_),eD=t.sparse??0,eB=eD>0?Math.min(1,eF/.35):1,eE=A?A.amplitude:0,eG=A?A.freqX:0,ek=A?A.freqY:0,eU=A?A.speed:0,eL=A?A.sizeBoost:1,ez=A?A.troughShade:0,eI=A?A.lift:0,eN=eE>0?1/(2*eE):0,eV=A?A.center[0]:0,eO=A?A.center[1]:0,eW=A?Math.cos(A.tilt):1,ej=A?Math.sin(A.tilt):0,eY=A?Math.cos(A.yaw):1,eq=A?Math.sin(A.yaw):0,eH=A?(A.columns-1)/2*A.spacing:1,eQ=A?(A.rows-1)/2*A.spacing:1,eX=A?A.edgeFade:0,eK=1-eX,eZ=A?A.vortex:null,e$=eZ?eZ.strength:0,eJ=eZ?eZ.plateau:1,e0=eZ?eZ.strands:1,e1=eZ?eZ.spread:0,e2=eZ?eZ.radius:0,e3=eZ?eZ.height:0,e4=eZ?eZ.meander:0,e5=eZ?eZ.meanderFreq:0,e6=eZ?eZ.coreBias:1,e7=eZ?eZ.twist:0,e8=eZ?eZ.spin:0,e9=eZ?eZ.stagger:0,te=eZ?eZ.flash:0,tt=e0>1?1/(e0-1):0,ti=Math.max(1e-4,1-e9),tr=M*e8,ta=M*e8*.5,tn=t.assemble??1,to=t.assembleFrom??null,ts=tn<1&&null!==to,tl=t.assembleSpread??10,tu=t.assembleGlow??0,td=t.scan??1,tc=t.scanGlow??0,tf=t.scanTilt??0,th=td<.9999,tm=m-h||1;for(let e=0;e<f;e+=1){let t=3*e,c=16*e,f=r[t],m=r[t+1],p=r[t+2],w=f,S=m,C=p,y=0,A=1,z=1,en=1,el=0,eP=1;if(ts&&to){let i=(tn-.6*l[e])/.4,r=i<0?0:i>1?1:i,a=r*r*r*(r*(6*r-15)+10),o=to[0]+n[t]*tl,s=to[1]+n[t+1]*tl,u=to[2]+n[t+2]*tl;w=o+(f-o)*a,S=s+(m-s)*a,C=u+(p-u)*a,eP=r}else if(eu&&R){let t=e%ed,i=l[e],r=43758.5453*Math.sin(127.1*t),a=r-Math.floor(r),n=2.3999632*t+a*eT,o=em*(.55+.9*a),s=Math.cos(n)>=0?1:-1,c=d[2*e]*eb,h=d[2*e+1]*eb,v=i+T*ey,g=v<1?v:1,x=n+g*eg+Math.sin(g*ev*eT+M*ew+n)*ep,b=Math.cos(x),R=Math.sin(x),_=o*(1+g*ex)*(1+.3*Math.sin(g*ev*eT*.7+M*ew*1.3+n)),F=b*_+b*c-R*h,D=ec+(R*_+R*c+b*h)*eS,B=ef+g*eh;if(v>1){let e=v-1,t=e<1?e:1,i=t*t*(3-2*t),r=-Math.PI/2+Math.PI/2*s*i,a=e*eM;F+=Math.cos(r)*a,B+=Math.sin(r)*a,D+=i*eC}if(D<16&&(D=1+2.5*Math.log(1+Math.exp((D-1)/2.5))),T>0){let e=Math.min(1,Math.max(0,(T-.72)/.28));A=1-e*e*(3-2*e)}w=f+(F-f)*P,S=m+(D-m)*P,C=p+(B-p)*P,y=Math.min(1,1.6*P)*(1-.5*u[e])}else if(eu){let i=Math.min(1,Math.max(0,(b-l[e]*er)/(1-er))),r=Math.min(1,i/.55),a=r*r*(3-2*r);if(a>0){let r,o,s;if(v)r=v[t]*a,o=v[t+1]*a,s=v[t+2]*a;else{let e=a*et;r=n[t]*e+(f-F)*a*ei;let i=Math.hypot(r,o=n[t+1]*e+(m-D)*a*ei,s=n[t+2]*e+(p-B)*a*ei)*ea,l=Math.cos(i),u=Math.sin(i),d=r*l+s*u;s=-r*u+s*l,r=d}let d=Math.sin(1.4*M+6.2831853*l[e])*eo*a;r+=n[t]*d,o+=n[t+1]*d,(s+=n[t+2]*d)>0&&(s*=es),w+=r,S+=o;let c=w-F,h=(C+=s)-B,g=1+(eR-1)*a,x=e_*a;w=F+c*g+h*x,C=B-c*x+h*g,y=Math.min(1,1.6*a)*(1-.5*u[e]),A=1-Math.max(0,(i-.75)/.25)}}else if(eA){let i=f+v[t],r=m+v[t+1],a=p+v[t+2],n=(_-20261*e%1e3/1e3*e9)/ti,o=n<0?0:n>1?1:n,s=o*o*o*(o*(6*o-15)+10),l=Math.min(1,Math.sin(Math.PI*s)*eJ)*e$,u=(eE*Math.sin(i*eG+M*eU)+eE*Math.sin(r*ek+M*eU*.8))*s,d=f+(i-f)*s,c=m+(r-m)*s,g=p+(a+u-p)*s,x=0;if(l>1e-4){let t=e%e0,i=t*tt-.5,r=0x9e3779b1*e%1e3/1e3,a=40503*e%997/997,n=r*e5*eT+1.7*t,o=e2*Math.pow(a,e6),s=12289*e%1009/1009*eT+r*e7+tr,u=F+i*e1+Math.sin(n+ta)*e4+Math.cos(s)*o,f=h+r*e3,m=B+i*e1*.3+Math.sin(.6*n+1.7+ta)*e4*.5+Math.sin(s)*o;d+=(u-d)*l,c+=(f-c)*l,g+=(m-g)*l,x=1-a}if(w=d,S=c,C=g,y=l*te*(.12+.88*x),en=1+(eL-1)*s,eX>0){let e=(r-eO)/eW,t=Math.max(Math.abs((i-eV- -e*ej*eq)/eY)/eH,Math.abs(e)/eQ);if(t>eK){let e=Math.min(1,(t-eK)/eX);en*=1-e*e*(3-2*e)}}z=1-ez*(.5-Math.min(.5,Math.max(-.5,u*eN)))*s;let b=s<.5?0:(s-.5)/.5;el=eI*b*b*(3-2*b)}let eZ=0;if(g&&x>.001){let e=f-g.x,t=m-g.y,i=p-g.z,r=Math.hypot(e,t,i);if(r<Z){let a=(eZ=(1-r/Z)*x)*eZ*$/(r||1e-4);w+=e*a,S+=t*a,C+=i*a}}if(W>0){let t=6.2831853*l[e];w+=Math.sin(M*j+t)*W,S+=Math.sin(M*j*1.3+1.7*t)*W,C+=Math.cos(M*j*.8+t)*W}let e8=s[e]*q*(1-eF),tp=1,tv=0;if(th){let e=td-(m-h-(f-F)*tf)/tm;tp=e<=0?0:e<.05?e/.05:1,e>=0&&e<.14&&(tv=(1-e/.14)*tc)}ts&&(tp=eP<=0?0:.55+.45*eP,tv=Math.sin(Math.PI*eP)*tu);let tg=eZ>0||eu||eA?J:ee;tg<Y&&(tg=Y),R&&(tg=Math.max(tg,.6*P)),th&&(tg=Math.max(tg,.3)),ts&&(tg=Math.max(tg,.4)),H?tg=1:1!==Q&&(tg!==X&&(X=tg,K=1-Math.pow(1-tg,Q)),tg=K),E[c+12]+=(w-E[c+12])*tg,E[c+13]+=(S-E[c+13])*tg,E[c+14]+=(C-E[c+14])*tg;let tw=eD>0&&0x85ebca77*e%1e3/1e3<eD?eB:1,tx=o[e]*A*en*tp*tw,tb=(th||ts)&&0===tp||0===tw?0:E[c]+(tx-E[c])*tg;E[c]=tb,E[c+5]=tb,E[c+10]=tb;let tS=eZ*eZ,tM=I.r*tv,tC=I.g*tv,ty=I.b*tv,tT=Math.max(k*tS,N*y,e8,tM,el),tP=Math.max(U*tS,V*y,e8,tC,el),tR=Math.max(L*tS,O*y,e8,ty,el);G[t]+=(tT-G[t])*tg,G[t+1]+=(tP-G[t+1])*tg,G[t+2]+=(tR-G[t+2])*tg;let t_=(1-.85*Math.min(1,y))*z,tA=a[t]*t_,tF=a[t+1]*t_,tD=a[t+2]*t_;if(eA){let e=Math.max(0,(eF-.5)/.5),t=e*e*(3-2*e);tA+=(1-tA)*t,tF+=(1-tF)*t,tD+=(1-tD)*t}if(i.instanceColor){let e=i.instanceColor.array;e[t]+=(tA-e[t])*tg,e[t+1]+=(tF-e[t+1])*tg,e[t+2]+=(tD-e[t+2])*tg}}i.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},V=async(e,t,i)=>k(await L({kind:"glyph",config:e,baseRgb:U(t)}),{color:t,finish:i,center:e.center}),O=async(e,t,i,r)=>k(await L({kind:"hand",config:e,wave:t,baseRgb:U(i),manifestUrl:new URL("/assets/hand/points.manifest.json",window.location.href).href,binaryUrl:new URL("/assets/hand/points.bin",window.location.href).href}),{color:i,finish:r,center:e.center}),W=`
  uniform float uTime;
  uniform float uRise;
  uniform float uSize;
  uniform float uScale;
  // x: phase [0,1), y: speed (cycles/s), z: sway amplitude, w: size jitter.
  attribute vec4 aSeed;
  varying float vFade;
  void main() {
    float t = fract(aSeed.x + uTime * aSeed.y);
    vec3 p = position;
    p.y += t * uRise;
    p.x += sin(uTime * 0.5 + aSeed.x * 41.0) * aSeed.z;
    p.z += cos(uTime * 0.42 + aSeed.x * 57.0) * aSeed.z;
    vFade = smoothstep(0.0, 0.18, t) * (1.0 - smoothstep(0.6, 0.95, t));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aSeed.w * (uScale / -mv.z);
  }
`,j=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFade;
  void main() {
    float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
    if (a < 0.02) discard;
    gl_FragColor = vec4(uColor, a * vFade * uOpacity);
  }
`,Y=e=>{let t=(0,R.createRandom)(e.seed),i=e.count,a=new Float32Array(3*i),n=new Float32Array(4*i);for(let r=0;r<i;r+=1)a[3*r]=e.center[0]+(2*t()-1)*e.spreadX,a[3*r+1]=e.center[1],a[3*r+2]=e.center[2]+(2*t()-1)*e.spreadZ,n[4*r]=t(),n[4*r+1]=e.speed[0]+t()*(e.speed[1]-e.speed[0]),n[4*r+2]=e.sway*(.5+t()),n[4*r+3]=.6+.8*t();let o=new r.BufferGeometry;o.setAttribute("position",new r.BufferAttribute(a,3)),o.setAttribute("aSeed",new r.BufferAttribute(n,4));let s=new r.ShaderMaterial({uniforms:{uTime:{value:0},uRise:{value:e.rise},uSize:{value:e.size},uScale:{value:500},uColor:{value:new r.Color(e.color)},uOpacity:{value:e.opacity}},vertexShader:W,fragmentShader:j,transparent:!0,depthWrite:!1,blending:r.AdditiveBlending}),l=new r.Points(o,s);return l.frustumCulled=!1,{points:l,update:e=>{s.uniforms.uTime.value=e},resize:e=>{s.uniforms.uScale.value=.5*e}}};var q=e.i(92033),H=e.i(93501);let Q=async(e,t,i)=>k(await L({kind:"tree",config:e,baseRgb:U(t),manifestUrl:new URL("/assets/tree/points.manifest.json",window.location.href).href,binaryUrl:new URL("/assets/tree/points.bin",window.location.href).href}),{color:t,finish:i,center:e.center,pointerRelax:!0});var X=e.i(59216);let K=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;class Z extends s{material;fsQuad;constructor(e){super(),this.material=new r.ShaderMaterial({uniforms:{tWave:{value:null},tTree:{value:null},uWipe:{value:0},uTilt:{value:e},uAA:{value:.0016},uWaveShift:{value:0},uTreeShift:{value:0}},vertexShader:K,fragmentShader:`
        uniform sampler2D tWave;
        uniform sampler2D tTree;
        uniform float uWipe;
        uniform float uTilt;
        uniform float uAA;
        uniform float uWaveShift;
        uniform float uTreeShift;
        varying vec2 vUv;
        void main() {
          // Tilted, bottom-up sweep line. Below it (smaller coord) → the tree is revealed.
          // A tiny smoothstep anti-aliases the cut — a clean edge, no bright seam or scan band.
          float lineC = vUv.y + (vUv.x - 0.5) * uTilt;
          float m = 1.0 - smoothstep(uWipe - uAA, uWipe + uAA, lineC);
          // Each layer drifts vertically at its own rate → parallax.
          vec3 waveC = texture2D(tWave, vUv + vec2(0.0, uWaveShift)).rgb;
          vec3 treeC = texture2D(tTree, vUv + vec2(0.0, uTreeShift)).rgb;
          gl_FragColor = vec4(mix(waveC, treeC, m), 1.0);
        }
      `}),this.fsQuad=new c(this.material)}setViews(e,t,i,r,a){this.material.uniforms.tWave.value=e,this.material.uniforms.tTree.value=t,this.material.uniforms.uWipe.value=i,this.material.uniforms.uWaveShift.value=r,this.material.uniforms.uTreeShift.value=a}render(e,t){e.setRenderTarget(this.renderToScreen?null:t),this.fsQuad.render(e)}dispose(){this.material.dispose(),this.fsQuad.dispose()}}let $=e=>{e.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let t of Array.isArray(e.material)?e.material:[e.material])t.map?.dispose(),t.dispose()})},J=e=>e<0?0:e>1?1:e,ee=e=>e*e*e*(e*(6*e-15)+10),et=(e,t,i)=>J((e-t)/(i-t)),ei=()=>new Promise(e=>window.setTimeout(e,0)),er=async(e,{settled:t,onContextChange:i})=>{let n,{colors:o,materials:s,glyph:l,hand:u,tree:d,handAnchor:h,treeAnchor:m,field:v,dust:T,life:R,waveMotes:A,treeMotes:F,scatter:B,wave:k,sequence:U,camera:L}=H.sceneConfig,z=new r.Scene;z.fog=new r.Fog(o.fog,H.sceneConfig.fog.near,H.sceneConfig.fog.far);let I=new r.PerspectiveCamera(L.fov,1,.1,600),W=new URLSearchParams(window.location.search).has("debug"),j=(0,S.deviceTier)(),K="mobile"===j,er=(0,S.wantsPointer)(j),ea=(0,M.isFlowMode)(),en=(0,S.particleScale)(j),eo=(e,t)=>Math.max(t,Math.round(e*en)),es={...l,count:eo(l.count,6e3),dnaScale:ea?1:1.18},el={...u,density:eo(u.density,3)},eu={...d,density:eo(d.density,1)},ed={...T,count:eo(T.count,200)},ec=V(es,o.particle,s.particle),ef=ea?null:O(el,{...k,fitToCount:"desktop"===j},o.particle,s.particle),eh=K||ea?null:Q(eu,o.particle,s.particle),em=()=>{},ep=new Promise(e=>{em=e});await ei();let ev=new a.WebGLRenderer({antialias:!1,alpha:!1,stencil:!1,powerPreference:K?"default":"high-performance",preserveDrawingBuffer:W});ev.setPixelRatio((0,S.clampedPixelRatio)(j)),ev.shadowMap.enabled=!K,ev.shadowMap.type=r.PCFSoftShadowMap,ev.toneMapping=r.ACESFilmicToneMapping,ev.toneMappingExposure=H.sceneConfig.exposure,e.appendChild(ev.domElement);let eg=ev.domElement,ew=ev.getContext(),ex=!1,eb=e=>{e.preventDefault(),ex=!0,i()},eS=()=>{ex=!0,i()};eg.addEventListener("webglcontextlost",eb),eg.addEventListener("webglcontextrestored",eS),await ei();let eM=new a.PMREMGenerator(ev),eC=new r.Scene;eC.add(y(o.backdropTop,o.backdropBottom,100));let ey=eM.fromScene(eC,.04).texture;z.environment=ey,await ei(),z.add(y(o.backdropTop,o.backdropBottom));let eT=v.centerY-v.height/2,eP=_({...v,radiusTop:v.radiusTop*v.heroScale,radiusBottom:v.radiusBottom*v.heroScale,height:v.height*v.heroScale,centerY:eT+v.height*v.heroScale/2},o.field,R.color);eP.uBuild.value=0,z.add(eP.lines);let eR={color:o.fog,near:H.sceneConfig.fog.near,far:H.sceneConfig.fog.far},e_=D(ed,o.dust,eR);z.add(e_.points);let eA=D(ed,o.dust,eR);eA.points.position.set(u.center[0],0,u.center[2]),z.add(eA.points);let eF=(e,t)=>{e.life.uFlowTint.value.set(R.color).multiplyScalar(t.flow),e.life.uFlowAmp.value=t.sway},eD=null,eB=!1;Promise.all([ec,ep]).then(([e])=>{if(eB){e.mesh.geometry.dispose(),e.mesh.material.dispose();return}return eD=e,eF(e,R.glyph),z.add(e.mesh),ev.compileAsync(z,I).then(()=>void 0)}).catch(()=>{}).finally(q.markSceneStep);let eE=_(v,o.field,R.color);eE.uBuild.value=0,eE.lines.position.set(h[0],u.center[1]+1,h[2]),eE.lines.scale.set(.72,.92,.72),z.add(eE.lines);let eG=Y({...A,count:eo(A.count,50)});eG.points.visible=!1,z.add(eG.points),await ei();let ek=null;(ef?Promise.all([ef,ep]):Promise.reject(Error("flow mode: no hand"))).then(([e])=>{if(eB){e.mesh.geometry.dispose(),e.mesh.material.dispose();return}ek=e,eF(e,R.hand),e.mesh.visible=!1,N(e,{pointer:null,pointerConfig:H.sceneConfig.pointer,pointerGate:0,scatter:0,scatterConfig:B,scan:0,idle:H.sceneConfig.idle,time:0}),z.add(e.mesh),e.mesh.visible=!0;let t=ev.compileAsync(z,I);return e.mesh.visible=!1,t.then(()=>void 0)}).catch(()=>{}).finally(q.markSceneStep);let eU=new r.Group;eU.visible=!1;let eL=_(v,o.field,R.color);eL.uBuild.value=0,eL.lines.position.set(m[0],d.center[1]+1,m[2]),eU.add(eL.lines);let ez=D(ed,o.dust,eR);ez.points.position.set(m[0],0,m[2]),eU.add(ez.points);let eI=Y({...F,count:eo(F.count,40)});eU.add(eI.points),z.add(eU),await ei();let eN=null,eV=null,eO=!1,eW=()=>new Promise(e=>{"function"==typeof window.requestIdleCallback?window.requestIdleCallback(()=>e(),{timeout:600}):window.setTimeout(e,16)}),ej=async e=>{eF(e,R.tree),e.mesh.castShadow=!1,e.mesh.receiveShadow=!1;let t=null;if(er&&e.relax&&(t=((e,t,i)=>{let a=Math.floor(e.length/3),n=E(a),o=n*n,s=new Float32Array(4*o);for(let t=0;t<a;t+=1)s[4*t]=e[3*t],s[4*t+1]=e[3*t+1],s[4*t+2]=e[3*t+2];let l=new r.DataTexture(s,n,n,r.RGBAFormat,r.FloatType);l.minFilter=r.NearestFilter,l.magFilter=r.NearestFilter,l.needsUpdate=!0;let u={type:r.HalfFloatType,format:r.RGBAFormat,minFilter:r.NearestFilter,magFilter:r.NearestFilter,depthBuffer:!1,stencilBuffer:!1},d=new r.WebGLRenderTarget(n,n,u),f=new r.WebGLRenderTarget(n,n,u),h=new r.ShaderMaterial({uniforms:{tPos:{value:l},tPrev:{value:null},uPointer:{value:new r.Vector3},uRadius:{value:t.radius},uStrength:{value:t.strength},uRelax:{value:t.relax},uReturn:{value:t.returnRelax},uGate:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tPos;
      uniform sampler2D tPrev;
      uniform vec3 uPointer;
      uniform float uRadius;
      uniform float uStrength;
      uniform float uRelax;
      uniform float uReturn;
      uniform float uGate;
      varying vec2 vUv;
      void main() {
        vec3 rest = texture2D(tPos, vUv).xyz;
        vec4 prev = texture2D(tPrev, vUv);
        // updateCloud, verbatim: influence = 1 - d/radius inside the radius, displacement
        // influence^2 * strength along the outward radial, heat = influence^2.
        vec3 toC = rest - uPointer;
        float d = length(toC);
        float inf = d < uRadius ? (1.0 - d / uRadius) * uGate : 0.0;
        vec3 target = toC * ((inf * inf * uStrength) / max(d, 1e-4));
        // ...and its easing: fast while the cursor is on the bead, much slower on the way back.
        // mix(a, b, t) IS a += (b - a) * t.
        float ease = inf > 0.0 ? uRelax : uReturn;
        gl_FragColor = vec4(mix(prev.xyz, target, ease), mix(prev.w, inf * inf, ease));
      }
    `}),m=new c(h),p=!1,v=new r.Color;return{step:(e,r)=>{let a=e.getRenderTarget();if(!p){p=!0;let t=e.getClearColor(v).getHex(),i=e.getClearAlpha();for(let t of(e.setClearColor(0,0),[d,f]))e.setRenderTarget(t),e.clear(!0,!1,!1);e.setClearColor(t,i)}h.uniforms.uRadius.value=t.radius,h.uniforms.uStrength.value=t.strength,h.uniforms.uRelax.value=t.relax,h.uniforms.uReturn.value=t.returnRelax,h.uniforms.uGate.value=+!!r,r&&h.uniforms.uPointer.value.copy(r),h.uniforms.tPrev.value=d.texture,e.setRenderTarget(f),m.render(e),e.setRenderTarget(a);let n=d;d=f,f=n,i.value=d.texture},debugStats:e=>{let t=new Uint16Array(4*o);e.readRenderTargetPixels(d,0,0,n,n,t);let i=0,r=0;for(let e=0;e<o;e+=1){let a=G(t[4*e]),n=G(t[4*e+1]),o=G(t[4*e+2]),s=G(t[4*e+3]),l=Math.hypot(a,n,o);l>i&&(i=l),s>r&&(r=s)}return{maxDisplacement:i,maxHeat:r}},dispose:()=>{l.dispose(),d.dispose(),f.dispose(),h.dispose(),m.dispose()}}})(e.basePositions,H.sceneConfig.pointer,e.relax.uRelaxMap)).step(ev,null),N(e,{pointer:null,pointerConfig:H.sceneConfig.pointer,pointerGate:0,scatter:0,scatterConfig:B,idle:H.sceneConfig.idle,immediate:!0,time:0}),await eW(),eB){t?.dispose(),e.mesh.geometry.dispose(),e.mesh.material.dispose();return}eU.add(e.mesh);let i=eU.visible;eU.visible=!0;let a=ev.compileAsync(z,e1);(eU.visible=i,await a,eB||(await eW(),eB))?t?.dispose():(eU.visible=!0,ev.setRenderTarget(e6),ev.render(z,e1),ev.setRenderTarget(null),eU.visible=i,eV=t,eN=e,e.life.uSynapse.value=6)},eY=()=>(eO=!0,(eh??Q(eu,o.particle,s.particle)).then(e=>{if(eB){e.mesh.geometry.dispose(),e.mesh.material.dispose();return}return ej(e)}).catch(()=>{}));z.add(new r.HemisphereLight(o.skyFill,o.groundFill,.3)),z.add(new r.AmbientLight(0xffffff,.12));let eq=new r.DirectionalLight(o.keyLight,2.6);eq.position.set(l.lightDirection[0],l.lightDirection[1],l.lightDirection[2]),eq.target.position.set(l.center[0],l.center[1],l.center[2]),eq.castShadow=!0;let eH=(0,S.byTier)(j,{desktop:2048,tablet:2048,mobile:1024});if(eq.shadow.mapSize.set(eH,eH),eq.shadow.camera.near=1,eq.shadow.camera.far=110,eq.shadow.camera.left=-14,eq.shadow.camera.right=14,eq.shadow.camera.top=20,eq.shadow.camera.bottom=-14,eq.shadow.bias=-3e-4,eq.shadow.normalBias=.08,z.add(eq),z.add(eq.target),!K){let e=new r.DirectionalLight(o.skyFill,1.1);e.position.set(14,18,-30),z.add(e)}await ei();let eQ=new p(ev),eX=new w(z,I);eQ.addPass(eX);let eK=new Z(U.wipeTilt);eK.enabled=!1,eQ.addPass(eK);let eZ=(K?.5:1)*(0,S.viewScale)(),e$=K?.5:1,eJ=new P(H.sceneConfig.bloom,(0,S.bloomQuality)(j));eQ.addPass(eJ);let e0=new f(x);e0.uniforms.offset.value=H.sceneConfig.vignette.offset,e0.uniforms.darkness.value=H.sceneConfig.vignette.darkness,eQ.addPass(e0),eQ.addPass(new g);let e1=new r.PerspectiveCamera(L.fov,1,.1,600),e2=new r.Vector3(...U.camera.treePos),e3=new r.Vector3(...U.camera.treeTarget);e1.position.copy(e2),e1.lookAt(e3);let e4=e=>{e1.position.set(e2.x+1.1*Math.sin(.1*e),e2.y+.5*Math.sin(.13*e+1.3),e2.z),e1.lookAt(e3)},e5=new r.WebGLRenderTarget(1,1,{type:r.HalfFloatType}),e6=new r.WebGLRenderTarget(1,1,{type:r.HalfFloatType}),e7=new r.Vector3(...U.camera.startPos),e8=new r.Vector3(...U.camera.endPos),e9=new r.Vector3(...U.camera.startTarget),te=new r.Vector3(...U.camera.endTarget),tt=new r.Vector3(...U.camera.finalPos),ti=new r.Vector3(...U.camera.finalTarget),tr=new r.Vector3,ta=new r.Vector3,tn=new r.Vector3,to=new r.Vector3,ts=new r.Vector3(0,1,0),tl=new r.Vector3,tu=new r.Raycaster,td=new r.Vector2,tc=new r.Plane,tf=new r.Vector3,th=new r.Vector3,tm=new r.Vector3(l.center[0],l.center[1],l.center[2]),tp=new r.Vector3(u.center[0],u.center[1],u.center[2]),tv=new r.Vector3(k.center[0],k.center[1],k.center[2]),tg=new r.Vector3(d.center[0],d.center[1],d.center[2]),tw=!1,tx=(e,t)=>tw?(e.getWorldDirection(tf),tc.setFromNormalAndCoplanarPoint(tf,t),tu.setFromCamera(td,e),tu.ray.intersectPlane(tc,th)?th:null):null,tb=t=>{let i=e.getBoundingClientRect();td.set((t.clientX-i.left)/i.width*2-1,-(2*((t.clientY-i.top)/i.height))+1),tw=!0},tS=new r.Vector2,tM=new r.Vector3,tC=(e,t,i,r,a,n,o)=>{e.rotation.set(n,a,0),tM.set(t,i,r).applyEuler(e.rotation),e.position.set(t-tM.x,i-tM.y+o,r-tM.z)},ty=()=>{tw=!1};er&&(e.addEventListener("pointermove",tb,{passive:!0}),e.addEventListener("pointerleave",ty,{passive:!0}));let tT=0,tP=0,tR=()=>{let t=e.clientWidth,i=e.clientHeight;if(0!==t&&0!==i&&(t!==tT||i!==tP)){if(tT=t,tP=i,I.aspect=t/i,I.updateProjectionMatrix(),e1.aspect=t/i,e1.updateProjectionMatrix(),ev.setSize(t,i),eQ.setSize(t,i),eQ.setPixelRatio((0,S.clampedPixelRatio)(j)),!ea){let e=ev.domElement.width,t=ev.domElement.height;e5.setSize(e,t),e6.setSize(e,t)}e_.resize(ev.domElement.height),eA.resize(ev.domElement.height),ez.resize(ev.domElement.height),eG.resize(ev.domElement.height),eI.resize(ev.domElement.height)}};tR(),await ei();let t_=new Set;if(z.traverse(e=>{for(let t of Array.isArray(e.material)?e.material:e.material?[e.material]:[])for(let e of Object.values(t))e instanceof r.Texture&&t_.add(e)}),t_.forEach(e=>ev.initTexture(e)),!ea){let e=new r.WebGLRenderTarget(1,1);eK.setViews(e5.texture,e6.texture,-.3,0,0),eK.render(ev,e),ev.setRenderTarget(null),e.dispose()}em(),K||ea?(0,q.markSceneStep)():eY().finally(q.markSceneStep);let tA=K?null:new ResizeObserver(()=>tR());tA?.observe(e);let tF=window.innerWidth,tD=()=>{window.innerWidth!==tF&&(tF=window.innerWidth,tR(),n&&clearTimeout(n),n=setTimeout(tR,300))};K&&window.addEventListener("resize",tD,{passive:!0});let tB=null,tE=0,tG=performance.now(),tk=!1,tU=e=>{tk&&ek&&(tk=!1,N(ek,{pointer:null,pointerConfig:H.sceneConfig.pointer,pointerGate:0,scatter:0,scatterConfig:B,idle:H.sceneConfig.idle,time:e,scan:1,wave:1,waveConfig:k,immediate:!0}))},tL=t?-1/0:0,tz=(e=performance.now())=>{let t=Math.min(.05,Math.max(0,(e-tG)/1e3));tG=e,tE+=t;let i=60*t;B.color=X.tuning.pink.color,B.glow=X.tuning.pink.glow,eJ.setConfig({threshold:X.tuning.bloom.threshold,strength:X.tuning.bloom.strength*eZ,radius:X.tuning.bloom.radius*e$}),eJ.enabled=eJ.strengthValue>.001;let r=null!==tB?tB:(0,C.getStoryProgress)();(e=>{let t,i=J(e/U.treeStart);if(i<=U.arrive){let e=ee(et(i,U.dollyStart,U.arrive));tr.lerpVectors(e7,e8,e),ta.lerpVectors(e9,te,e),t=U.camera.roll*Math.sin(Math.PI*e)}else{let e=ee(et(i,U.arrive,1));tr.lerpVectors(e8,tt,e),ta.lerpVectors(te,ti,e),t=0}tn.subVectors(ta,tr).normalize();let r=Math.cos(t),a=Math.sin(t);tl.crossVectors(tn,ts);let n=tn.dot(ts);to.copy(ts).multiplyScalar(r).addScaledVector(tl,a).addScaledVector(tn,n*(1-r)),Math.abs(to.dot(tn))>.99&&to.set(0,0,-1).addScaledVector(tn,tn.z).normalize(),I.up.copy(to),I.position.copy(tr),I.lookAt(ta)})(r),eN&&(eN.scan.uScan.value=et(r,U.treeScanRange[0],U.treeScanRange[1]),eN.scan.uScanTint.value.set(B.color).multiplyScalar(d.scanGlow));let a=J(r/U.treeStart),n=tE,o=(0,q.isPageRevealed)()?(0===tL&&(tL=n),Math.min(1,(n-tL)/U.intro.seconds)):0;K&&!ea&&!eO&&0!==tL&&(n-tL>=U.intro.seconds||r>.01)&&eY();let s=1-Math.pow(.94,60*t);tS.x+=((tw?td.x:0)-tS.x)*s,tS.y+=((tw?td.y:0)-tS.y)*s;let c=tS.x*R.cursorTilt.yaw,f=-tS.y*R.cursorTilt.pitch,h=1-ee(et(a,0,.08));if(eD&&tC(eD.mesh,l.center[0],l.center[1],l.center[2],(Math.sin(.45*n)*R.glyph.rock+c)*h,f*h,Math.sin(.3*n)*R.glyph.bob*h),ek){let e=ee(et(a,.42,.57))*Math.PI*2,t=ee(et(a,.44,.52))*(1-ee(et(a,k.transformRange[0]-.06,k.transformRange[0])));tC(ek.mesh,u.center[0],u.center[1],u.center[2],e+(Math.sin(.27*n+1)*R.hand.rock+c)*t,f*t,Math.sin(.19*n+2)*R.hand.bob*t)}eN&&tC(eN.mesh,d.center[0],d.center[1],d.center[2],Math.sin(.24*n+3)*R.tree.rock+c,f,Math.sin(.17*n+1)*R.tree.bob);let m=J(((0===tL?0:n-tL)-U.intro.seconds*U.intro.netDelay)/U.intro.netWeaveSeconds);eP.uBuild.value=m*(1-et(a,U.netRange[0],U.netRange[1])),eE.uBuild.value=et(a,.3,.47);let p=(U.treeScanRange[0]+U.treeScanRange[1])/2;eL.uBuild.value=et(r,p,U.treeScanRange[1]),eP.uTime.value=n,eE.uTime.value=n,eL.uTime.value=n,eP.lines.rotation.y=n*v.spin,eE.lines.rotation.y=n*v.spin,eL.lines.rotation.y=n*v.spin,e_.update(n),eA.update(n),ez.update(n),eD&&(eD.life.uTime.value=n),ek&&(ek.life.uTime.value=n),eN&&(eN.life.uTime.value=n),eG.update(n),eI.update(n),eG.points.visible=a>.35;let g=1-ee(et(a,0,U.scatterRange[0])),w=et(a,U.scatterRange[0],U.scatterRange[1]),x=et(a,.03,.2),b=et(a,.24,.5),S=a<.54;eD&&(eD.mesh.visible=S);let M=!K&&S;ev.shadowMap.autoUpdate!==M&&(ev.shadowMap.autoUpdate=M,ev.shadowMap.needsUpdate=M),S&&eD&&N(eD,{frameScale:i,pointer:g>.001?tx(I,tm):null,pointerConfig:H.sceneConfig.pointer,pointerGate:g,scatter:w,scatterConfig:B,flight:x,exit:b,idle:H.sceneConfig.idle,assemble:o,assembleFrom:U.camera.startPos,assembleSpread:U.intro.spread,assembleGlow:U.intro.glow,time:n});let y=et(a,k.transformRange[0],k.transformRange[1]),T=et(a,.42,.57),P=a>.4,_=P&&r<U.treeStart;if(ek){ek.mesh.visible=P;let e=y<=1e-4;ek.mesh.castShadow!==e&&(ek.mesh.castShadow=e,ek.mesh.receiveShadow=e)}if(ek&&_){let e=ee(et(a,U.arrive,U.arrive+.04))*(1-ee(et(a,k.transformRange[0]-.05,k.transformRange[0]))),t=ee(et(y,.85,1)),r=Math.max(e,t);tU(n),N(ek,{frameScale:i,pointer:r<=.001?null:e>=t?tx(I,tp):tx(I,tv),pointerConfig:H.sceneConfig.pointer,pointerGate:r,scatter:0,scatterConfig:B,scan:T,scanGlow:u.scanGlow,idle:H.sceneConfig.idle,sparse:u.sparse,wave:y,waveConfig:k,time:n})}let A={pointer:null,pointerConfig:H.sceneConfig.pointer,pointerGate:0,scatter:0,scatterConfig:B,idle:H.sceneConfig.idle,time:n};if(r>=U.treeStart&&r<U.wipeRange[1]){ek&&(ek.mesh.visible=!0,tU(n),N(ek,{...A,scan:1,wave:1,waveConfig:k,frameScale:i})),eU.visible=!1,ev.setRenderTarget(e5),ev.render(z,I),eV?.step(ev,null),ek&&(ek.mesh.visible=!1),eU.visible=!0,e4(n),ev.setRenderTarget(e6),ev.render(z,e1),ev.setRenderTarget(null),eU.visible=!1,ek&&(ek.mesh.visible=!0);let e=et(r,U.wipeRange[0],U.wipeRange[1]),t=U.wipeWaveDrop*e,a=-U.wipeTreeDrop*(1-e);eK.setViews(e5.texture,e6.texture,-.3+1.6*e,t,a),eX.enabled=!1,eK.enabled=!0,eQ.render();return}eK.enabled=!1,eX.enabled=!0,r>=U.wipeRange[1]?(eN&&(eN.pointer.uPointerTint.value.set(H.sceneConfig.pointer.color).multiplyScalar(H.sceneConfig.pointer.glow),eV?.step(ev,tx(e1,tg))),e4(n),eX.camera=e1,eU.visible=!0,ek&&(ek.mesh.visible=!1,tk=!0)):(eX.camera=I,eU.visible=!1),eQ.render()},tI=!1,tN=!0,tV=new IntersectionObserver(([e])=>{tN=e.isIntersecting},{rootMargin:ea?"0px":"100% 0px"});tV.observe(e);let tO=(0,S.frameBudgetMs)(j),tW=-1/0,tj=0,tY=(0,b.subscribeToTicker)(e=>{if(!tI&&tN&&!document.hidden){if(!(0,q.isPageRevealed)()){if(e-tW<250)return;tW=e}tz(e),tj+=1}},()=>tO),tq=window;return W&&(tq.__scene={pause:()=>{tI=!0},resume:()=>{tI=!1},frame:()=>tz(),info:()=>{let e=0;return z.traverse(t=>{t.isLight&&(e+=1)}),{...ev.info.render,programs:ev.info.programs?.length??0,geometries:ev.info.memory.geometries,textures:ev.info.memory.textures,tier:j,pixelRatio:ev.getPixelRatio(),shadows:ev.shadowMap.enabled,lights:e,glyph:es.count,handDensity:el.density,treeDensity:eu.density,dust:ed.count,frameBudgetMs:tO,contextLost:ew.isContextLost()}},progress:e=>{tB=e},relax:()=>({...eV?eV.debugStats(ev):{enabled:!1},map:eN?.relax?.uRelaxMap.value!==void 0&&eN?.relax?.uRelaxMap.value!==null,attributes:eN?Object.keys(eN.mesh.geometry.attributes):[],programs:(ev.info.programs??[]).filter(e=>e.cacheKey.includes("particle-cloud")).map(e=>({usedTimes:e.usedTimes,variant:e.cacheKey.includes("particle-cloud-relax")?"relax":"analytic",hasRelaxAttribute:Object.keys(e.getAttributes()).includes("aRelaxUv")}))}),inspect:()=>{let e=ek?.mesh.instanceMatrix.array;if(!e)return{hand:null};let t=1/0,i=-1/0,a=1/0,n=-1/0,o=1/0,s=-1/0,l=0;for(let r=0;r<e.length;r+=16){let u=e[r+12],d=e[r+13],c=e[r+14];e[r]>1e-4&&(l+=1),u<t&&(t=u),u>i&&(i=u),d<a&&(a=d),d>n&&(n=d),c<o&&(o=c),c>s&&(s=c)}let u=eN?.mesh.instanceMatrix.array,d=null;if(u){let e=1/0,t=-1/0,i=1/0,r=-1/0,a=1/0,n=-1/0;for(let o=0;o<u.length;o+=16){let s=u[o+12],l=u[o+13],d=u[o+14];s<e&&(e=s),s>t&&(t=s),l<i&&(i=l),l>r&&(r=l),d<a&&(a=d),d>n&&(n=d)}d={minX:e,maxX:t,minY:i,maxY:r,minZ:a,maxZ:n,count:u.length/16}}return{hand:{live:l,total:e.length/16},handBounds:{minX:t,maxX:i,minY:a,maxY:n,minZ:o,maxZ:s},treeBounds:d,camPos:I.position.toArray(),camDir:I.getWorldDirection(new r.Vector3).toArray(),camUp:I.up.toArray()}}}),{dispose:()=>{eB=!0,eg.removeEventListener("webglcontextlost",eb),eg.removeEventListener("webglcontextrestored",eS),tY(),tV.disconnect(),W&&delete tq.__scene,tA?.disconnect(),window.removeEventListener("resize",tD),n&&clearTimeout(n),er&&(e.removeEventListener("pointermove",tb),e.removeEventListener("pointerleave",ty)),eV?.dispose(),eQ.dispose(),eK.dispose(),e5.dispose(),e6.dispose(),$(z),$(eC),ey.dispose(),eM.dispose(),ev.dispose(),ew.isContextLost()||ev.forceContextLoss(),eg.parentNode===e&&e.removeChild(eg)},isBroken:()=>ex||ew.isContextLost(),resync:()=>{tN=!0;let t=ev.getPixelRatio();(eg.width!==Math.floor(e.clientWidth*t)||eg.height!==Math.floor(e.clientHeight*t))&&(tT=0,tP=0),tR()},frames:()=>tI?-1:tj,canvasOk:()=>eg.parentNode===e&&eg.width>0&&eg.height>0}};e.s(["ParticleScene",0,()=>{let e=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let t,i,r=e.current;if(!r)return;let a=!1,n=null,o=[],s=()=>{o.forEach(e=>e.dispose()),o=[]},l=0,u=!1,d=0,c=!0,f=-1/0,h=!1,m=!1,p=({settled:e=!1,replace:t=!1}={})=>{let i=++l;n&&(t?n.dispose():o.push(n)),n=null,u=!0,er(r,{settled:e,onContextChange:()=>{u&&(h=!0),c&&v()}}).then(e=>{a||i!==l?e.dispose():(u=!1,d=0,n=e,s(),(h||e.isBroken())&&(h=!1,c&&v()))}).catch(()=>{a||i!==l||(u=!1,d+=1,s(),r.querySelectorAll("canvas").forEach(e=>e.remove()),(0,q.markSceneReady)())})},v=()=>{if(a||u)return;if(n&&!n.isBroken())return void n.resync();if(!n&&d>=3)return;let e=f+1e3-performance.now();if(e>0){t&&clearTimeout(t),t=setTimeout(()=>c&&v(),e);return}f=performance.now(),p({settled:(0,q.isPageRevealed)(),replace:!0})},g=-1,w=window.__heroHealth??=[],x=e=>{w.push(`${Math.round(performance.now())}ms ${e}`)},b="",S=e=>b===e||(b=e,!1),C=e=>{x(e),n?.dispose(),n=null,g=-1,b="",v()},y=()=>{if(a||!m||document.hidden||u||!(0,q.isPageRevealed)()){b="";return}if(!n){d<3&&S("no scene")&&(x("no scene"),b="",v());return}if(n.isBroken()){S("context lost")&&C("context lost");return}if(!n.canvasOk()){S("canvas gone or empty")&&C("canvas gone or empty");return}let e=n.frames();if(e<0||e!==g){g=e,b="";return}if(!S("not drawing")){x("not drawing — re-sync"),n.resync();return}C("not drawing — rebuild")},T=e=>{e&&!i?(g=-1,b="",i=setInterval(y,1e3)):!e&&i&&(clearInterval(i),i=void 0)},P=new IntersectionObserver(([e])=>{T(m=e.isIntersecting)});P.observe(r),p();let R=(0,M.subscribeFlowMode)(()=>p()),_=new IntersectionObserver(([e])=>{(c=e.isIntersecting)&&v()},{rootMargin:"50% 0px"});_.observe(r);let A=()=>{!document.hidden&&c&&v()};return document.addEventListener("visibilitychange",A),window.addEventListener("pageshow",A),()=>{a=!0,R(),_.disconnect(),P.disconnect(),T(!1),document.removeEventListener("visibilitychange",A),window.removeEventListener("pageshow",A),t&&clearTimeout(t),s(),n?.dispose()}},[]),(0,t.jsx)("div",{ref:e,className:"h-full w-full transform-gpu backface-hidden will-change-transform","aria-hidden":"true"})}],51748)},83359,e=>{e.n(e.i(51748))}]);