'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import './StaggeredMenu.css';

export const StaggeredMenu = ({
  position = 'right',
  colors = ['#e7e3db', '#b5651d'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logoUrl,
  logoContent,
  headerActions,
  panelFooter,
  menuButtonColor = '#faf8f5',
  openMenuButtonColor = '#2f2218',
  accentColor = '#b5651d',
  changeMenuColorOnOpen = true,
  isFixed = false,
  closeOnClickAway = true,
  scrolled = false,
  hideHeader = false,
  externalOpen,
  onMenuOpen,
  onMenuClose,
}) => {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const preLayerElsRef = useRef([]);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);

  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const iconTlRef = useRef(null);
  const colorTweenRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const busyRef = useRef(false);
  const itemEntranceTweenRef = useRef(null);
  const location = useLocation();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      if (!panel) return;

      let preLayers = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer'));
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      }
      if (line1Ref.current) gsap.set(line1Ref.current, { y: -6, rotate: 0, transformOrigin: '50% 50%' });
      if (line2Ref.current) gsap.set(line2Ref.current, { y: 0, opacity: 1, scaleX: 1, transformOrigin: '50% 50%' });
      if (line3Ref.current) gsap.set(line3Ref.current, { y: 6, rotate: 0, transformOrigin: '50% 50%' });
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    itemEntranceTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
    const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
    const socialTitle = panel.querySelector('.sm-socials-title');
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));
    const footerEl = panel.querySelector('.sm-panel-footer');

    const offscreen = position === 'left' ? -100 : 100;
    const layerStates = layers.map((el) => ({ el, start: offscreen }));
    const panelStart = offscreen;

    if (itemEls.length) {
      gsap.set(itemEls, { yPercent: 140, rotate: 6 });
    }
    if (numberEls.length) {
      gsap.set(numberEls, { '--sm-num-opacity': 0 });
    }
    if (socialTitle) {
      gsap.set(socialTitle, { opacity: 0 });
    }
    if (socialLinks.length) {
      gsap.set(socialLinks, { y: 20, opacity: 0 });
    }
    if (footerEl) {
      gsap.set(footerEl, { y: 16, opacity: 0 });
    }

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.48, ease: 'power4.out' }, i * 0.065);
    });
    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.065 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.07 : 0);
    const panelDuration = 0.6;
    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStart = panelInsertTime + panelDuration * 0.14;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.78,
          ease: 'power4.out',
          stagger: { each: 0.06, from: 'start' },
        },
        itemsStart
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.5,
            ease: 'power2.out',
            '--sm-num-opacity': 1,
            stagger: { each: 0.055, from: 'start' },
          },
          itemsStart + 0.08
        );
      }
    }

    if (footerEl) {
      tl.to(
        footerEl,
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
        panelInsertTime + panelDuration * 0.35
      );
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.38;
      if (socialTitle) {
        tl.to(socialTitle, { opacity: 1, duration: 0.45, ease: 'power2.out' }, socialsStart);
      }
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
            stagger: { each: 0.07, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            },
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    itemEntranceTweenRef.current?.kill();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all = [...layers, panel];
    closeTweenRef.current?.kill();
    const offscreen = position === 'left' ? -100 : 100;
    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.3,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
        if (itemEls.length) {
          gsap.set(itemEls, { yPercent: 140, rotate: 6 });
        }
        const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
        if (numberEls.length) {
          gsap.set(numberEls, { '--sm-num-opacity': 0 });
        }
        const socialTitle = panel.querySelector('.sm-socials-title');
        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));
        const footerEl = panel.querySelector('.sm-panel-footer');
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 20, opacity: 0 });
        if (footerEl) gsap.set(footerEl, { y: 16, opacity: 0 });
        busyRef.current = false;
      },
    });
  }, [position]);

  const animateIcon = useCallback((opening) => {
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    const l3 = line3Ref.current;
    if (!l1 || !l2 || !l3) return;
    iconTlRef.current?.kill();

    const tl = gsap.timeline();
    if (opening) {
      tl.to(l1, { y: 0, rotate: 45, duration: 0.34, ease: 'power3.out' }, 0)
        .to(l2, { opacity: 0, scaleX: 0.2, duration: 0.2, ease: 'power2.out' }, 0)
        .to(l3, { y: 0, rotate: -45, duration: 0.34, ease: 'power3.out' }, 0);
    } else {
      tl.to(l1, { y: -6, rotate: 0, duration: 0.28, ease: 'power3.inOut' }, 0)
        .to(l2, { opacity: 1, scaleX: 1, duration: 0.24, ease: 'power2.out' }, 0.08)
        .to(l3, { y: 6, rotate: 0, duration: 0.28, ease: 'power3.inOut' }, 0);
    }
    iconTlRef.current = tl;
  }, []);

  const animateColor = useCallback(
    (opening) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, {
          color: targetColor,
          delay: 0.14,
          duration: 0.28,
          ease: 'power2.out',
        });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  useEffect(() => {
    if (toggleBtnRef.current) {
      if (changeMenuColorOnOpen) {
        const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  const closeMenu = useCallback((restoreFocus = false) => {
    if (openRef.current) {
      const panel = panelRef.current;
      if (panel && document.activeElement && panel.contains(document.activeElement)) {
        if (restoreFocus && toggleBtnRef.current) {
          toggleBtnRef.current.focus();
        } else {
          document.activeElement.blur();
        }
      }
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
    }
  }, [playClose, animateIcon, animateColor, onMenuClose]);

  const openMenu = useCallback(() => {
    if (!openRef.current) {
      openRef.current = true;
      setOpen(true);
      onMenuOpen?.();
      playOpen();
      animateIcon(true);
      animateColor(true);
    }
  }, [playOpen, animateIcon, animateColor, onMenuOpen]);

  const toggleMenu = useCallback(() => {
    if (openRef.current) {
      closeMenu(true);
    } else {
      openMenu();
    }
  }, [openMenu, closeMenu]);

  useEffect(() => {
    if (typeof externalOpen !== 'boolean') return;
    if (externalOpen && !openRef.current) {
      openMenu();
    } else if (!externalOpen && openRef.current) {
      closeMenu(false);
    }
  }, [externalOpen, openMenu, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleClickOutside = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target)
      ) {
        closeMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeOnClickAway, open, closeMenu]);

  const layerColors = (() => {
    const raw = colors && colors.length ? colors.slice(0, 4) : ['#e7e3db', '#b5651d'];
    const arr = [...raw];
    if (arr.length >= 3) {
      const mid = Math.floor(arr.length / 2);
      arr.splice(mid, 1);
    }
    return arr;
  })();

  return (
    <div
      className={`${className ? `${className} ` : ''}staggered-menu-wrapper${isFixed ? ' fixed-wrapper' : ''}`}
      style={accentColor ? { ['--sm-accent']: accentColor } : undefined}
      data-position={position}
      data-open={open || undefined}
      data-scrolled={scrolled || undefined}
    >
      <div
        className={`sm-backdrop${open ? ' visible' : ''}`}
        aria-hidden="true"
        onClick={() => closeMenu(true)}
      />

      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {layerColors.map((c, i) => (
          <div key={i} className="sm-prelayer" style={{ background: c }} />
        ))}
      </div>

      {!hideHeader && (
        <header className="staggered-menu-header" aria-label="Main navigation header">
          <div className="sm-logo" aria-label="Logo">
            {logoContent ? (
              logoContent
            ) : logoUrl ? (
              <img
                src={logoUrl}
                alt="Logo"
                className="sm-logo-img"
                draggable={false}
                width={110}
                height={24}
              />
            ) : null}
          </div>

          <div className="sm-header-right">
            {headerActions}
            <button
              ref={toggleBtnRef}
              className="sm-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span className="sm-hamburger" aria-hidden="true">
                <span ref={line1Ref} className="sm-hamburger-line" />
                <span ref={line2Ref} className="sm-hamburger-line" />
                <span ref={line3Ref} className="sm-hamburger-line" />
              </span>
            </button>
          </div>
        </header>
      )}

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        inert={!open}
      >
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list" data-numbering={displayItemNumbering || undefined}>
            {items && items.length ? (
              items.map((it, idx) => {
                const isInternal = it.link && it.link.startsWith('/');
                const isActive = isInternal && location.pathname === it.link;
                return (
                  <li className="sm-panel-itemWrap" key={it.label + idx}>
                    {isInternal ? (
                      <Link
                        className={`sm-panel-item${isActive ? ' active' : ''}`}
                        to={it.link}
                        aria-label={it.ariaLabel || it.label}
                        data-index={idx + 1}
                        onClick={() => closeMenu(false)}
                      >
                        <span className="sm-panel-itemLabel">{it.label}</span>
                      </Link>
                    ) : (
                      <a
                        className="sm-panel-item"
                        href={it.link}
                        aria-label={it.ariaLabel || it.label}
                        data-index={idx + 1}
                        onClick={() => closeMenu(false)}
                      >
                        <span className="sm-panel-itemLabel">{it.label}</span>
                      </a>
                    )}
                  </li>
                );
              })
            ) : (
              <li className="sm-panel-itemWrap" aria-hidden="true">
                <span className="sm-panel-item">
                  <span className="sm-panel-itemLabel">No items</span>
                </span>
              </li>
            )}
          </ul>

          {panelFooter && <div className="sm-panel-footer">{panelFooter}</div>}

          {displaySocials && socialItems && socialItems.length > 0 && (
            <div className="sm-socials" aria-label="Social links">
              <h3 className="sm-socials-title">Follow Us</h3>
              <ul className="sm-socials-list" role="list">
                {socialItems.map((s, i) => (
                  <li key={s.label + i} className="sm-socials-item">
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-socials-link"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default StaggeredMenu;
