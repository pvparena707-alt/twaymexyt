import React, { useState } from 'react';
import { CrosshairSettings } from '../types';
import { Copy, Check, RefreshCw, Layers, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function CrosshairCustomizer() {
  const [settings, setSettings] = useState<CrosshairSettings>({
    style: 'cross',
    size: 16,
    gap: 4,
    thickness: 2,
    color: '#00ff00',
    opacity: 1,
    outline: true,
    outlineColor: '#000000',
    outlineThickness: 1,
    dot: true,
    dotSize: 3,
  });

  const [bgScene, setBgScene] = useState<'grass' | 'sky' | 'void'>('grass');
  const [copied, setCopied] = useState(false);

  const styles: { value: CrosshairSettings['style']; label: string }[] = [
    { value: 'cross', label: 'Classic Cross' },
    { value: 'dot', label: 'Simple Dot' },
    { value: 'circle', label: 'Tactical Circle' },
    { value: 't-shape', label: 'T-Shape' },
    { value: 'arrow', label: 'Arrow Chevron' },
  ];

  const scenes = {
    grass: {
      label: 'Minecraft Grasslands',
      bgClass: 'bg-gradient-to-b from-sky-400 to-sky-200',
      element: (
        <div className="absolute inset-0 flex flex-col justify-end">
          {/* Sky elements */}
          <div className="absolute top-10 left-10 w-24 h-12 bg-white/80 rounded-full blur-xs" />
          <div className="absolute top-16 right-20 w-32 h-14 bg-white/80 rounded-full blur-xs" />
          {/* Mountains */}
          <div className="h-32 bg-slate-500/30 clip-triangle w-full" />
          {/* Ground */}
          <div className="h-28 bg-emerald-700 border-t-8 border-emerald-500 flex flex-col justify-between p-2">
            <div className="flex gap-4 opacity-20">
              <div className="w-8 h-8 bg-emerald-800 rounded-sm" />
              <div className="w-12 h-6 bg-emerald-800 rounded-sm" />
              <div className="w-6 h-10 bg-emerald-800 rounded-sm" />
            </div>
            <div className="h-6 bg-amber-800/80 -mx-2 -mb-2 border-t-4 border-amber-900" />
          </div>
          {/* Blocky Enemy Target */}
          <div className="absolute left-1/2 bottom-20 -translate-x-1/2 w-14 h-32 flex flex-col items-center">
            {/* Voxel player mockup */}
            <div className="w-10 h-10 bg-blue-500 border-2 border-blue-600 rounded-sm shadow-md" /> {/* Head */}
            <div className="w-14 h-16 bg-red-500 border-2 border-red-600 rounded-sm flex justify-between" /> {/* Body */}
            <div className="w-12 h-8 bg-zinc-700 border-2 border-zinc-800 rounded-sm" /> {/* Legs */}
          </div>
        </div>
      )
    },
    sky: {
      label: 'Bedwars Void',
      bgClass: 'bg-gradient-to-b from-indigo-950 to-blue-900',
      element: (
        <div className="absolute inset-0 flex flex-col justify-end">
          {/* Stars */}
          <div className="absolute top-5 left-5 w-1 h-1 bg-white rounded-full animate-pulse" />
          <div className="absolute top-20 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-75" />
          <div className="absolute top-10 right-10 w-1 h-1 bg-white rounded-full animate-pulse" />
          <div className="absolute top-28 right-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-150" />
          {/* Void Islands */}
          <div className="absolute left-1/2 bottom-12 -translate-x-1/2 w-48 h-10 bg-zinc-800 border-t-4 border-zinc-500 rounded-md">
            <div className="absolute top-2 left-6 w-3 h-3 bg-red-600 rounded-sm" /> {/* Red Bed */}
            <div className="absolute top-1 right-12 w-6 h-4 bg-zinc-600 rounded-sm" /> {/* Chest */}
          </div>
          <div className="absolute left-12 bottom-8 w-16 h-6 bg-zinc-800 border-t-4 border-zinc-500 rounded-md" />
          <div className="absolute right-12 bottom-6 w-16 h-6 bg-zinc-800 border-t-4 border-zinc-500 rounded-md" />
        </div>
      )
    },
    void: {
      label: 'Cosmic Night',
      bgClass: 'bg-black',
      element: (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-indigo-500/10 animate-ping absolute" />
          <div className="w-16 h-16 rounded-full bg-purple-500/20 absolute" />
          <p className="text-zinc-600 font-mono text-[10px] select-none text-center">HIGH CONTRAST MODE</p>
        </div>
      )
    }
  };

  const handleReset = () => {
    setSettings({
      style: 'cross',
      size: 16,
      gap: 4,
      thickness: 2,
      color: '#00ff00',
      opacity: 1,
      outline: true,
      outlineColor: '#000000',
      outlineThickness: 1,
      dot: true,
      dotSize: 3,
    });
  };

  const generateSettingsString = () => {
    return `style: ${settings.style} | size: ${settings.size} | gap: ${settings.gap} | thickness: ${settings.thickness} | color: ${settings.color} | dot: ${settings.dot ? settings.dotSize : 'none'}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateSettingsString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Render crosshair based on settings
  const renderCrosshair = () => {
    const { style, size, gap, thickness, color, opacity, outline, outlineColor, outlineThickness, dot, dotSize } = settings;
    const halfSize = size / 2;
    const totalSize = size + gap * 2 + outlineThickness * 2;

    const crosshairStyle: React.CSSProperties = {
      color: color,
      opacity: opacity,
      position: 'relative',
      width: `${totalSize}px`,
      height: `${totalSize}px`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    // Render outline shadow filter if outline is enabled
    const outlineShadow = outline 
      ? `drop-shadow(0px 0px ${outlineThickness}px ${outlineColor}) drop-shadow(0px 0px ${outlineThickness}px ${outlineColor})` 
      : 'none';

    if (style === 'dot') {
      return (
        <div style={crosshairStyle}>
          <div 
            style={{
              width: `${dotSize}px`,
              height: `${dotSize}px`,
              backgroundColor: color,
              borderRadius: '50%',
              filter: outlineShadow,
            }}
          />
        </div>
      );
    }

    return (
      <div style={crosshairStyle}>
        {/* Center Dot */}
        {dot && (
          <div 
            style={{
              position: 'absolute',
              width: `${dotSize}px`,
              height: `${dotSize}px`,
              backgroundColor: color,
              borderRadius: '50%',
              zIndex: 10,
              filter: outlineShadow,
            }}
          />
        )}

        {/* Style specific lines */}
        {style === 'cross' && (
          <>
            {/* Top arm */}
            <div 
              style={{
                position: 'absolute',
                top: `0px`,
                width: `${thickness}px`,
                height: `${size}px`,
                backgroundColor: color,
                transform: `translateY(${-gap}px)`,
                filter: outlineShadow,
              }}
            />
            {/* Bottom arm */}
            <div 
              style={{
                position: 'absolute',
                bottom: `0px`,
                width: `${thickness}px`,
                height: `${size}px`,
                backgroundColor: color,
                transform: `translateY(${gap}px)`,
                filter: outlineShadow,
              }}
            />
            {/* Left arm */}
            <div 
              style={{
                position: 'absolute',
                left: `0px`,
                width: `${size}px`,
                height: `${thickness}px`,
                backgroundColor: color,
                transform: `translateX(${-gap}px)`,
                filter: outlineShadow,
              }}
            />
            {/* Right arm */}
            <div 
              style={{
                position: 'absolute',
                right: `0px`,
                width: `${size}px`,
                height: `${thickness}px`,
                backgroundColor: color,
                transform: `translateX(${gap}px)`,
                filter: outlineShadow,
              }}
            />
          </>
        )}

        {style === 't-shape' && (
          <>
            {/* Bottom arm */}
            <div 
              style={{
                position: 'absolute',
                bottom: `0px`,
                width: `${thickness}px`,
                height: `${size}px`,
                backgroundColor: color,
                transform: `translateY(${gap}px)`,
                filter: outlineShadow,
              }}
            />
            {/* Left arm */}
            <div 
              style={{
                position: 'absolute',
                left: `0px`,
                width: `${size}px`,
                height: `${thickness}px`,
                backgroundColor: color,
                transform: `translateX(${-gap}px)`,
                filter: outlineShadow,
              }}
            />
            {/* Right arm */}
            <div 
              style={{
                position: 'absolute',
                right: `0px`,
                width: `${size}px`,
                height: `${thickness}px`,
                backgroundColor: color,
                transform: `translateX(${gap}px)`,
                filter: outlineShadow,
              }}
            />
          </>
        )}

        {style === 'circle' && (
          <div 
            style={{
              position: 'absolute',
              width: `${size + gap}px`,
              height: `${size + gap}px`,
              border: `${thickness}px solid ${color}`,
              borderRadius: '50%',
              filter: outlineShadow,
            }}
          />
        )}

        {style === 'arrow' && (
          <div 
            style={{
              position: 'absolute',
              width: `${size}px`,
              height: `${size}px`,
              borderLeft: `${thickness}px solid ${color}`,
              borderTop: `${thickness}px solid ${color}`,
              transform: 'rotate(45deg)',
              filter: outlineShadow,
            }}
          />
        )}

        {style === 'chevron' && (
          <div 
            style={{
              position: 'absolute',
              width: `${size}px`,
              height: `${size}px`,
              borderLeft: `${thickness}px solid ${color}`,
              borderBottom: `${thickness}px solid ${color}`,
              transform: 'rotate(45deg) translateY(-2px)',
              filter: outlineShadow,
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8" id="crosshair-customizer">
      {/* Settings Column */}
      <div className="lg:col-span-5 space-y-6 bg-zinc-900/20 rounded-xl border border-zinc-800 p-5 sm:p-6" id="crosshair-controls">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="text-blue-500" size={20} />
            <h2 className="text-xl font-bold text-white">Crosshair Designer</h2>
          </div>
          <button 
            onClick={handleReset}
            className="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition"
          >
            <RefreshCw size={12} />
            Reset Defaults
          </button>
        </div>

        {/* Styles list */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Crosshair Shape</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {styles.map((styleOpt) => (
              <button
                key={styleOpt.value}
                onClick={() => setSettings(prev => ({ ...prev, style: styleOpt.value }))}
                className={`py-2 px-3 text-xs font-bold rounded-lg border transition ${
                  settings.style === styleOpt.value
                    ? 'bg-blue-600/10 border-blue-500 text-blue-400'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                {styleOpt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="space-y-4 pt-2">
          {/* Size */}
          {settings.style !== 'dot' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-zinc-300">Size</span>
                <span className="font-mono text-zinc-500">{settings.size}px</span>
              </div>
              <input 
                type="range" 
                min="4" 
                max="40" 
                value={settings.size}
                onChange={(e) => setSettings(prev => ({ ...prev, size: Number(e.target.value) }))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          )}

          {/* Gap */}
          {settings.style !== 'dot' && settings.style !== 'circle' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-zinc-300">Gap Size</span>
                <span className="font-mono text-zinc-500">{settings.gap}px</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="20" 
                value={settings.gap}
                onChange={(e) => setSettings(prev => ({ ...prev, gap: Number(e.target.value) }))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          )}

          {/* Thickness */}
          {settings.style !== 'dot' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-zinc-300">Thickness</span>
                <span className="font-mono text-zinc-500">{settings.thickness}px</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="8" 
                value={settings.thickness}
                onChange={(e) => setSettings(prev => ({ ...prev, thickness: Number(e.target.value) }))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          )}

          {/* Color & Opacity */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-zinc-300">Crosshair Color</span>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={settings.color}
                  onChange={(e) => setSettings(prev => ({ ...prev, color: e.target.value }))}
                  className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
                />
                <span className="font-mono text-xs text-zinc-400 uppercase">{settings.color}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-zinc-300">Opacity</span>
              <div className="flex justify-between text-[10px] text-zinc-500">
                <span>0%</span>
                <span>100%</span>
              </div>
              <input 
                type="range" 
                min="0.1" 
                max="1" 
                step="0.1"
                value={settings.opacity}
                onChange={(e) => setSettings(prev => ({ ...prev, opacity: Number(e.target.value) }))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* Dot Toggles */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80">
              <span className="text-xs font-semibold text-zinc-300">Center Dot</span>
              <input 
                type="checkbox" 
                checked={settings.dot}
                onChange={(e) => setSettings(prev => ({ ...prev, dot: e.target.checked }))}
                className="rounded text-blue-600 focus:ring-blue-500 bg-zinc-800 border-zinc-700 h-4 w-4"
              />
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80">
              <span className="text-xs font-semibold text-zinc-300">Outline Shadow</span>
              <input 
                type="checkbox" 
                checked={settings.outline}
                onChange={(e) => setSettings(prev => ({ ...prev, outline: e.target.checked }))}
                className="rounded text-blue-600 focus:ring-blue-500 bg-zinc-800 border-zinc-700 h-4 w-4"
              />
            </div>
          </div>

          {/* Conditional Dot Size */}
          {settings.dot && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-zinc-300">Dot Size</span>
                <span className="font-mono text-zinc-500">{settings.dotSize}px</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={settings.dotSize}
                onChange={(e) => setSettings(prev => ({ ...prev, dotSize: Number(e.target.value) }))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          )}
        </div>
      </div>

      {/* Preview Column */}
      <div className="lg:col-span-7 flex flex-col gap-4" id="crosshair-preview-panel">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon className="text-teal-400" size={18} />
            <h3 className="text-sm font-bold text-zinc-300">Real-time Game Sandbox</h3>
          </div>
          <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
            {(Object.keys(scenes) as Array<keyof typeof scenes>).map((sceneKey) => (
              <button
                key={sceneKey}
                onClick={() => setBgScene(sceneKey)}
                className={`px-3 py-1 text-xs font-bold rounded-md transition ${
                  bgScene === sceneKey
                    ? 'bg-zinc-800 text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {sceneKey === 'grass' ? 'Grass' : sceneKey === 'sky' ? 'Void' : 'High Con'}
              </button>
            ))}
          </div>
        </div>

        {/* Core Screen Visualizer Container */}
        <div className={`relative h-96 w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl ${scenes[bgScene].bgClass}`} id="game-sandbox-screen">
          {/* Custom background visual elements based on scene */}
          {scenes[bgScene].element}

          {/* Centered Crosshair */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            {renderCrosshair()}
          </div>

          {/* Corner Guides */}
          <div className="absolute top-4 left-4 font-mono text-[9px] text-white/50 bg-black/40 px-2 py-1 rounded select-none">
            FPS: 144 | twaymexYT HUD
          </div>
          <div className="absolute bottom-4 right-4 font-mono text-[9px] text-white/50 bg-black/40 px-2 py-1 rounded select-none">
            BLOXD.IO SIMULATOR
          </div>
        </div>

        {/* Config Export Area */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Your Custom Crosshair Code</span>
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={13} />
                  Copy Config
                </>
              )}
            </button>
          </div>
          <div className="rounded-lg bg-zinc-900/40 p-3 border border-zinc-800/50 font-mono text-xs text-blue-400 break-all">
            {generateSettingsString()}
          </div>
          <p className="text-[11px] text-zinc-500 flex items-start gap-1">
            <Sparkles size={12} className="text-yellow-500 shrink-0 mt-0.5" />
            <span>Copy this custom config code to easily load these exact settings in your next game, or share it with your friends on Discord!</span>
          </p>
        </div>
      </div>
    </div>
  );
}
