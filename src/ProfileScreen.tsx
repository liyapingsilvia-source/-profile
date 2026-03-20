import React, { useState, useEffect, useRef } from 'react';
import {
  Pencil, Footprints, UserPlus, Menu, ChevronDown, Camera, 
  Grid3X3, Bookmark, Heart, Image, Repeat2, Plus,
  Home, Users, MessageSquare, User, ListTodo
} from 'lucide-react';
import { motion } from 'motion/react';
import Matter from 'matter-js';

const BACKGROUND_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg width="328" height="128" viewBox="0 0 328 128" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M312.321 115.92C302.121 115.92 295.401 109.2 295.401 98.9999C295.401 89.5199 302.301 82.7999 311.961 82.7999C321.441 82.7999 327.681 88.9199 327.681 98.4599C327.681 99.5999 327.561 101.22 327.381 102.18H300.201V95.5799H320.421L317.361 96.4799C317.361 92.5199 315.381 90.4799 311.601 90.4799C308.001 90.4799 305.781 92.6399 305.781 96.3599V101.52C305.781 105 308.001 107.58 312.501 107.58C315.381 107.58 317.661 106.38 319.041 104.04L327.021 108.12C324.381 113.1 318.681 115.92 312.321 115.92Z" fill="#F2F2F2"/>
<path d="M280.54 115.2V72.8999H291.34V115.2H280.54Z" fill="#F2F2F2"/>
<path d="M264.72 115.2V83.5199H275.52V115.2H264.72ZM270.12 81.2399C266.58 81.2399 264.12 78.5999 264.12 75.2999C264.12 72.0599 266.58 69.4199 270.12 69.4199C273.66 69.4199 276.12 72.0599 276.12 75.2999C276.12 78.5999 273.66 81.2399 270.12 81.2399Z" fill="#F2F2F2"/>
<path d="M244.518 115.2V82.1999C244.518 75.8399 248.658 71.8799 255.318 71.8799C258.078 71.8799 259.098 71.9999 261.318 72.6599V80.2199C260.118 79.8599 259.398 79.7399 258.438 79.7399C256.458 79.7399 255.318 80.8199 255.318 82.5599V115.2H244.518ZM239.838 91.7999V83.5199H260.598V91.7999H239.838Z" fill="#F2F2F2"/>
<path d="M221.037 115.92C210.957 115.92 203.877 109.5 203.877 99.3599C203.877 89.2199 210.957 82.7999 221.037 82.7999C231.117 82.7999 238.197 89.2199 238.197 99.3599C238.197 109.5 231.117 115.92 221.037 115.92ZM221.037 107.04C224.757 107.04 227.097 104.16 227.097 99.3599C227.097 94.5599 224.757 91.6799 221.037 91.6799C217.257 91.6799 214.977 94.5599 214.977 99.3599C214.977 104.16 217.257 107.04 221.037 107.04Z" fill="#F2F2F2"/>
<path d="M181.986 115.2V83.5199H192.186V86.3399C193.446 84.1799 196.026 82.7999 199.626 82.7999C200.346 82.7999 200.946 82.8599 201.426 82.9799V93.3599C200.406 93.1199 199.446 92.9999 198.366 92.9999C194.826 92.9999 192.786 95.0399 192.786 100.38V115.2H181.986Z" fill="#F2F2F2"/>
<path d="M144.368 127.2V83.5199H154.568V86.7599C156.368 84.1799 159.668 82.7999 163.808 82.7999C171.788 82.7999 177.908 89.4599 177.908 99.2999C177.908 109.14 172.028 115.92 163.808 115.92C160.148 115.92 157.088 114.66 155.168 112.56V127.2H144.368ZM160.688 107.04C164.468 107.04 166.808 104.16 166.808 99.3599C166.808 94.5599 164.468 91.6799 160.688 91.6799C156.848 91.6799 154.568 94.5599 154.568 99.3599C154.568 104.16 156.848 107.04 160.688 107.04Z" fill="#F2F2F2"/>
<path d="M108.861 115.2V83.5199H119.061V86.3399C120.321 84.1799 122.901 82.7999 126.501 82.7999C127.221 82.7999 127.821 82.8599 128.301 82.9799V93.3599C127.281 93.1199 126.321 92.9999 125.241 92.9999C121.701 92.9999 119.661 95.0399 119.661 100.38V115.2H108.861Z" fill="#F2F2F2"/>
<path d="M88.7058 115.92C80.0658 115.92 73.3458 111.42 73.3458 102.3V83.52H84.1458V101.64C84.1458 105.12 85.8258 107.04 88.7058 107.04C91.6458 107.04 93.3258 105.12 93.3258 101.64V83.52H104.126V102.3C104.126 111.42 97.3458 115.92 88.7058 115.92Z" fill="#F2F2F2"/>
<path d="M52.4044 115.92C42.3244 115.92 35.2444 109.5 35.2444 99.3599C35.2444 89.2199 42.3244 82.7999 52.4044 82.7999C62.4844 82.7999 69.5644 99.3599 69.5644 109.5 62.4844 115.92 52.4044 115.92ZM52.4044 107.04C56.1244 107.04 58.4644 104.16 58.4644 99.3599C58.4644 94.5599 56.1244 91.6799 52.4044 91.6799C48.6244 91.6799 46.3444 94.5599 46.3444 99.3599C46.3444 104.16 48.6244 107.04 52.4044 107.04Z" fill="#F2F2F2"/>
<path d="M10.2 127.2L15.06 111.66L16.14 109.68L23.64 83.52H34.62L21.3 127.2H10.2ZM10.26 114.66L0 83.52H10.92L17.64 106.2H20.76L19.44 114.66H10.26Z" fill="#F2F2F2"/>
<path d="M282.409 43.9199C272.209 43.9199 265.489 37.1999 265.489 26.9999C265.489 17.5199 272.389 10.7999 282.049 10.7999C291.529 10.7999 297.769 16.9199 297.769 26.4599C297.769 27.5999 297.649 29.2199 297.469 30.1799H270.289V23.5799H290.509L287.449 24.4799C287.449 20.5199 285.469 18.4799 281.689 18.4799C278.089 18.4799 275.869 20.6399 275.869 24.3599V29.5199C275.869 32.9999 278.089 35.5799 282.589 35.5799C285.469 35.5799 287.749 34.3799 289.129 32.0399L297.109 36.1199C294.469 41.0999 288.769 43.9199 282.409 43.9199Z" fill="#F2F2F2"/>
<path d="M257.271 43.7999C250.551 43.7999 246.891 40.5599 246.891 34.6199V4.8599L257.691 0.779907V32.0999C257.691 33.8399 258.591 34.6799 260.391 34.6799C261.051 34.6799 261.831 34.5599 262.671 34.2599V42.9599C260.811 43.4999 259.071 43.7999 257.271 43.7999ZM242.211 19.7999V11.5199H262.971V19.7999H242.211Z" fill="#F2F2F2"/>
<path d="M224.694 43.9199C214.494 43.9199 207.774 37.1999 207.774 26.9999C207.774 17.5199 214.674 10.7999 224.334 10.7999C233.814 10.7999 240.054 16.9199 240.054 26.4599C240.054 27.5999 239.934 29.2199 239.754 30.1799H212.574V23.5799H232.794L229.734 24.4799C229.734 20.5199 227.754 18.4799 223.974 18.4799C220.374 18.4799 218.154 20.6399 218.154 24.3599V29.5199C218.154 32.9999 220.374 35.5799 224.874 35.5799C227.754 35.5799 230.034 34.3799 231.414 32.0399L239.394 36.1199C236.754 41.0999 231.054 43.9199 224.694 43.9199Z" fill="#F2F2F2"/>
<path d="M192.913 43.1999V0.899902H203.713V43.1999H192.913Z" fill="#F2F2F2"/>
<path d="M155.296 55.1999V11.5199H165.496V14.7599C167.296 12.1799 170.596 10.7999 174.736 10.7999C182.716 10.7999 188.836 17.4599 188.836 27.2999C188.836 37.1399 182.956 43.9199 174.736 43.9199C171.076 43.9199 168.016 42.6599 166.096 40.5599V55.1999H155.296ZM171.616 35.0399C175.396 35.0399 177.736 32.1599 177.736 27.3599C177.736 22.5599 175.396 19.6799 171.616 19.6799C167.776 19.6799 165.496 22.5599 165.496 27.3599C165.496 32.1599 167.776 35.0399 171.616 35.0399Z" fill="#F2F2F2"/>
<path d="M101.273 43.1999V11.5199H111.473V14.3999C112.973 12.1799 116.333 10.7999 120.353 10.7999C124.373 10.7999 127.493 12.2399 129.353 14.6999C131.093 12.3599 134.693 10.7999 138.473 10.7999C146.333 10.7999 150.533 14.7599 150.533 22.0799V43.1999H139.733V24.8399C139.733 21.8399 138.173 20.0999 135.653 20.0999C132.953 20.0999 131.273 21.8399 131.273 24.8399V43.1999H120.473V24.8399C120.473 21.8399 118.973 20.0999 116.393 20.0999C113.693 20.0999 112.073 21.8999 112.073 24.8399V43.1999H101.273Z" fill="#F2F2F2"/>
<path d="M80.0313 43.9199C69.9513 43.9199 62.8713 37.4999 62.8713 27.3599C62.8713 17.2199 69.9513 10.7999 80.0313 10.7999C90.1113 10.7999 97.1913 17.2199 97.1913 27.3599C97.1913 37.4999 90.1113 43.9199 80.0313 43.9199ZM80.0313 35.0399C83.7513 35.0399 86.0913 32.1599 86.0913 27.3599C86.0913 22.5599 83.7513 19.6799 80.0313 19.6799C76.2513 19.6799 73.9713 22.5599 73.9713 27.3599C73.9713 32.1599 76.2513 35.0399 80.0313 35.0399Z" fill="#F2F2F2"/>
<path d="M40.5359 44.16C27.4559 44.16 18.5759 35.22 18.5759 22.08C18.5759 8.88 27.4559 0 40.5359 0C51.3959 0 58.4159 4.92 60.5159 13.8L49.3559 17.1C48.0959 12.66 44.9759 10.2 40.4159 10.2C34.4159 10.2 30.7559 14.7 30.7559 22.08C30.7559 29.46 34.4159 33.96 40.4759 33.96C44.9758 33.96 48.0959 31.5 49.3559 27.06L60.3959 30.3C58.2958 39.24 51.5159 44.16 40.5359 44.16Z" fill="#F2F2F2"/>
</svg>
`)}`;

const GRAVITY_ITEMS = [
  { url: 'https://picui.ogmua.cn/s1/2026/03/19/69bbc1d602f7a.webp', label: 'add name' },
  { url: 'https://picui.ogmua.cn/s1/2026/03/19/69bbc1d60dbac.webp', label: 'add photo' },
  { url: 'https://picui.ogmua.cn/s1/2026/03/19/69bbc1d6108a5.webp', label: 'add bio' }
];

const GravityMode = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bodies, setBodies] = useState<{ id: number; x: number; y: number; angle: number; url: string; label: string; width: number; height: number }[]>([]);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const engineRef = useRef<Matter.Engine | null>(null);

  const toggleGyro = async () => {
    if (gyroEnabled) {
      setGyroEnabled(false);
      return;
    }

    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission();
        if (permissionState === 'granted') {
          setGyroEnabled(true);
        }
      } catch (error) {
        console.error('Gyroscope permission denied:', error);
      }
    } else {
      // For non-iOS devices or older browsers
      setGyroEnabled(true);
    }
  };
  
  useEffect(() => {
    if (!containerRef.current) return;

    const { Engine, Render, Runner, Bodies, Composite, Events, Mouse, MouseConstraint } = Matter;
    
    const engine = Engine.create();
    engineRef.current = engine;
    const world = engine.world;
    
    // Get container dimensions
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Add mouse control
    const mouse = Mouse.create(containerRef.current);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.8, // Increased stiffness to prevent overlapping while dragging
        render: {
          visible: false
        }
      }
    });

    // Allow scrolling through the gravity layer
    (mouseConstraint as any).mouse.element.removeEventListener("mousewheel", (mouse as any).mousewheel);
    (mouseConstraint as any).mouse.element.removeEventListener("DOMMouseScroll", (mouse as any).mousewheel);

    // Create walls
    const ground = Bodies.rectangle(width / 2, height + 40, width, 100, { isStatic: true });
    const ceiling = Bodies.rectangle(width / 2, -40, width, 100, { isStatic: true });
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true });
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true });
    
    // Create image bodies
    const imageBodies = GRAVITY_ITEMS.map((item, i) => {
      const w = 132;
      const h = 132;
      // Spawn centered with slight horizontal offset and large vertical spacing to prevent initial overlap
      const x = width / 2 + (i % 2 === 0 ? -30 : 30);
      const y = -150 - (i * 250); 
      
      const body = Bodies.circle(x, y, 72, { // Physical radius 72 vs visual radius 66 creates a 12px gap
        restitution: 0.5,
        friction: 0.1,
        frictionAir: 0.02, 
        density: 0.001
      });
          
      (body as any).url = item.url;
      (body as any).label = item.label;
      (body as any).width = w;
      (body as any).height = h;
      return body;
    });

    Composite.add(world, [ground, ceiling, leftWall, rightWall, mouseConstraint, ...imageBodies]);

    const runner = Runner.create();
    Runner.run(runner, engine);

    const updateState = () => {
      setBodies(imageBodies.map(body => ({
        id: body.id,
        x: body.position.x,
        y: body.position.y,
        angle: body.angle,
        url: (body as any).url,
        label: (body as any).label,
        width: (body as any).width,
        height: (body as any).height
      })));
    };

    Events.on(engine, 'afterUpdate', updateState);

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (!engineRef.current) return;
      
      const gravity = engineRef.current.world.gravity;
      const { beta, gamma } = event;

      if (beta !== null && gamma !== null) {
        // Map orientation to gravity
        // beta: -180 to 180 (front/back tilt)
        // gamma: -90 to 90 (left/right tilt)
        
        // Normalize values for gravity (usually around 1.0)
        const sensitivity = 0.05;
        gravity.x = gamma * sensitivity;
        gravity.y = beta * sensitivity;
      }
    };

    if (gyroEnabled) {
      window.addEventListener('deviceorientation', handleOrientation);
    }

    return () => {
      Runner.stop(runner);
      Engine.clear(engine);
      Events.off(engine, 'afterUpdate', updateState);
      window.removeEventListener('deviceorientation', handleOrientation);
      if (mouseConstraint.mouse.element) {
        mouseConstraint.mouse.element.removeEventListener("mousedown", (mouse as any).mousedown);
        mouseConstraint.mouse.element.removeEventListener("mousemove", (mouse as any).mousemove);
        mouseConstraint.mouse.element.removeEventListener("mouseup", (mouse as any).mouseup);
        mouseConstraint.mouse.element.removeEventListener("touchstart", (mouse as any).mousedown);
        mouseConstraint.mouse.element.removeEventListener("touchmove", (mouse as any).mousemove);
        mouseConstraint.mouse.element.removeEventListener("touchend", (mouse as any).mouseup);
      }
    };
  }, [gyroEnabled]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 overflow-hidden pointer-events-auto z-10"
      style={{ touchAction: 'none' }}
    >
      {/* Gyroscope Toggle Button */}
      <button 
        onClick={toggleGyro}
        className={`absolute top-4 right-4 z-30 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all ${
          gyroEnabled ? 'bg-black text-white' : 'bg-white/80 backdrop-blur-sm text-black border border-black/10'
        }`}
      >
        {gyroEnabled ? 'Gyro On' : 'Enable Gyro'}
      </button>

      {bodies.map(body => (
        <div
          key={body.id}
          className="absolute pointer-events-none rounded-full overflow-hidden flex flex-col items-center"
          style={{
            width: body.width,
            height: body.height,
            left: body.x - body.width / 2,
            top: body.y - body.height / 2,
            transform: `rotate(${body.angle}rad)`,
            backdropFilter: 'blur(11.2px)',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 12.8px 32px rgba(0, 0, 0, 0.02), inset 0 0 10px rgba(255, 255, 255, 0.03)',
          }}
        >
          {/* Icon - Restored to 50% size and positioned with a top offset */}
          <img 
            src={body.url} 
            alt="Gravity item" 
            className="w-[50%] h-[50%] object-contain"
            style={{ marginTop: '18px' }}
            referrerPolicy="no-referrer"
          />
          
          {/* Capsule Button - Positioned lower to ensure a gap */}
          <div 
            className="absolute flex flex-row justify-center items-center bg-black text-white text-[10px] font-medium"
            style={{
              width: '74.2px',
              height: '22.4px',
              left: '31.2px',
              top: '94px',
              padding: '4.8px 9.6px',
              gap: '4.8px',
              borderRadius: '11.2px',
              textTransform: 'lowercase'
            }}
          >
            {body.label}
          </div>
        </div>
      ))}
    </div>
  );
};

const CustomRepostIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 1L21 5L17 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 11V9C3 7.93913 3.42143 6.92172 4.17157 6.17157C4.92172 5.42143 5.93913 5 7 5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 23L3 19L7 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 13V15C21 16.0609 20.5786 17.0783 19.8284 17.8284C19.0783 18.5786 18.0609 19 17 19H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('grid');

  const tabs = [
    { id: 'grid', icon: Grid3X3 },
    { id: 'repost', icon: Repeat2 },
    { id: 'bookmark', icon: Bookmark },
    { id: 'heart', icon: Heart },
  ];

  const completionCards = [
    {
      id: 1,
      title: 'Share your daily routine',
      icon: <Image className="w-8 h-8 text-black" />,
      buttonText: 'Upload',
    },
    {
      id: 2,
      title: 'Add a profile photo',
      icon: <Camera className="w-8 h-8 text-black" />,
      buttonText: 'Add photo',
    },
    {
      id: 3,
      title: 'Share your first video',
      icon: <Camera className="w-8 h-8 text-black" />,
      buttonText: 'Create',
    }
  ];

  return (
    <div className="bg-white min-h-full flex flex-col relative overflow-hidden">
      {activeTab === 'grid' && <GravityMode />}
      
      {/* Status Bar Space */}
      <div className="h-12 flex justify-between items-center px-6 text-[15px] font-bold relative z-20">
        <span>8:00</span>
        <div className="flex items-center gap-1.5">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect y="8" width="3" height="4" rx="1" fill="black"/>
            <rect x="5" y="6" width="3" height="6" rx="1" fill="black"/>
            <rect x="10" y="3" width="3" height="9" rx="1" fill="black"/>
            <rect x="15" width="3" height="12" rx="1" fill="black"/>
          </svg>
          <svg width="17" height="12" viewBox="0 -1 17 13" fill="none">
            <path d="M8.5 12C9.32843 12 10 11.3284 10 10.5C10 9.67157 9.32843 9 8.5 9C7.67157 9 7 9.67157 7 10.5C7 11.3284 7.67157 12 8.5 12Z" fill="black"/>
            <path d="M12.035 7.465C11.097 6.527 9.833 6 8.5 6C7.167 6 5.903 6.527 4.965 7.465L3.55 6.05C4.863 4.737 6.631 4 8.5 4C10.369 4 12.137 4.737 13.45 6.05L12.035 7.465Z" fill="black"/>
            <path d="M15.571 3.929C13.696 2.054 11.196 1 8.5 1C5.804 1 3.304 2.054 1.429 3.929L0.015 2.515C2.266 0.264 5.266 -1 8.5 -1C11.734 -1 14.734 0.264 16.985 2.515L15.571 3.929Z" fill="black"/>
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="black" strokeWidth="1"/>
            <rect x="2" y="2" width="18" height="8" rx="2" fill="black"/>
            <path d="M23 4V8C23.5523 8 24 7.55228 24 7V5C24 4.44772 23.5523 4 23 4Z" fill="black"/>
          </svg>
        </div>
      </div>

      {/* Header Navigation */}
      <div className="flex justify-between items-center px-4 h-11 relative z-20">
        <Pencil className="w-6 h-6" />
        <div className="flex items-center gap-4">
          <Footprints className="w-6 h-6" />
          <UserPlus className="w-6 h-6" />
          <Menu className="w-6 h-6" />
        </div>
      </div>

      {/* Profile Section */}
      <div className="px-6 pt-4 flex justify-between items-start relative z-20">
        <div className="flex flex-col gap-2">
          <button className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full w-fit">
            <Plus className="w-4 h-4" />
            <span className="text-[15px] font-semibold">Add name</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <span className="text-[13px] text-gray-500">@user1221</span>
          
          <div className="flex gap-6 mt-2">
            <div className="flex flex-col items-center">
              <span className="font-bold text-[17px]">0</span>
              <span className="text-[12px] text-gray-400">Following</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-[17px]">0</span>
              <span className="text-[12px] text-gray-400">Followers</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-[17px]">0</span>
              <span className="text-[12px] text-gray-400">Likes</span>
            </div>
          </div>

          <button className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full w-fit mt-2">
            <Plus className="w-4 h-4" />
            <span className="text-[13px] font-medium">Add bio</span>
            <span className="text-gray-300 mx-1">·</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
            <span className="text-[13px] text-gray-400">I'm interested in...</span>
          </button>
        </div>

        {/* Avatar Area */}
        <div className="relative">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_2009_3995)">
              <path d="M0 48C0 21.4903 21.4903 0 48 0V0C74.5097 0 96 21.4903 96 48V48C96 74.5097 74.5097 96 48 96V96C21.4903 96 0 74.5097 0 48V48Z" fill="black" fillOpacity="0.05"/>
            </g>
            <path d="M52.7499 47.9999C52.7499 50.6233 50.6233 52.7499 47.9999 52.7499C45.3766 52.7499 43.2499 50.6233 43.2499 47.9999C43.2499 45.3766 45.3766 43.2499 47.9999 43.2499C50.6233 43.2499 52.7499 45.3766 52.7499 47.9999Z" fill="black"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M36.9077 35.7502C33.8212 36.2132 31.3507 38.5512 30.7183 41.6075C29.845 45.8285 29.8044 50.1794 30.5988 54.416L30.7045 54.9798C31.3424 58.3819 34.0708 61.0032 37.4957 61.5044L38.9757 61.721C44.96 62.5967 51.0399 62.5967 57.0242 61.721L58.5041 61.5044C61.929 61.0032 64.6575 58.3819 65.2954 54.9798L65.4011 54.416C66.1954 50.1794 66.1548 45.8285 65.2815 41.6075C64.6492 38.5512 62.1786 36.2132 59.0921 35.7502L57.3653 35.4912C56.6762 35.3878 56.0277 35.1003 55.4884 34.6591L54.6808 33.9983C53.9363 33.3892 53.564 33.0846 53.1656 32.8379C52.3082 32.307 51.3478 31.9642 50.348 31.8321C49.8835 31.7708 49.4025 31.7708 48.4406 31.7708H47.5592C46.5973 31.7708 46.1164 31.7708 45.6518 31.8321C44.652 31.9642 43.6916 32.307 42.8342 32.8379C42.4358 33.0846 42.0635 33.3891 41.3191 33.9983L40.5114 34.6591C39.9721 35.1003 39.3237 35.3878 38.6346 35.4912L36.9077 35.7502ZM55.9166 47.9999C55.9166 52.3722 52.3722 55.9166 47.9999 55.9166C43.6277 55.9166 40.0832 52.3722 40.0832 47.9999C40.0832 43.6277 43.6277 40.0833 47.9999 40.0833C52.3722 40.0833 55.9166 43.6277 55.9166 47.9999Z" fill="black"/>
            <defs>
              <clipPath id="clip0_2009_3995">
                <path d="M0 48C0 21.4903 21.4903 0 48 0V0C74.5097 0 96 21.4903 96 48V48C96 74.5097 74.5097 96 48 96V96C21.4903 96 0 74.5097 0 48V48Z" fill="white"/>
              </clipPath>
            </defs>
          </svg>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 mt-6 relative z-20">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex justify-center py-3 relative ${
              activeTab === tab.id ? 'text-black' : 'text-gray-300'
            }`}
          >
            <tab.icon className="w-6 h-6" />
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-black"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 bg-white flex flex-col relative">
        {activeTab === 'grid' && (
          <div className="flex-1 flex items-center justify-center py-20 relative overflow-hidden">
            <img 
              src={BACKGROUND_SVG} 
              alt="Background" 
              className="w-[328px] h-[128px] object-contain z-0"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>
    </div>
  );
}
