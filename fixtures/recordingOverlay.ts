import { Page } from '@playwright/test';

export async function installRecordingOverlay(page: Page, testTitle: string) {
  await page.addInitScript((title: string) => {
    const installOverlay = () => {
      if (document.getElementById('playwright-recording-label')) {
        return;
      }

      let actionNumber = 0;
      let highlightedElement: HTMLElement | null = null;
      let originalHighlightStyle: Pick<CSSStyleDeclaration, 'outline' | 'outlineOffset' | 'boxShadow'> | null = null;
      const banner = document.createElement('div');
      banner.id = 'playwright-recording-label';
      banner.setAttribute('aria-hidden', 'true');
      Object.assign(banner.style, {
        position: 'fixed',
        top: '12px',
        left: '12px',
        right: '12px',
        zIndex: '2147483647',
        maxWidth: '760px',
        margin: '0 auto',
        padding: '13px 16px',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderLeft: '8px solid #ffd400',
        borderRadius: '9px',
        background: 'rgba(8, 18, 32, 0.97)',
        color: '#fff',
        fontFamily: 'Arial, sans-serif',
        pointerEvents: 'none',
        whiteSpace: 'normal',
        boxShadow: '0 6px 24px rgba(0, 0, 0, 0.55)',
        boxSizing: 'border-box',
      });

      const caseLabel = document.createElement('div');
      caseLabel.textContent = `TEST CASE · ${title}`;
      Object.assign(caseLabel.style, {
        marginBottom: '5px',
        color: '#ffe36e',
        fontSize: '13px',
        fontWeight: '700',
        lineHeight: '1.35',
        letterSpacing: '0.04em',
      });

      const actionLabel = document.createElement('div');
      Object.assign(actionLabel.style, {
        color: '#fff',
        fontSize: '20px',
        fontWeight: '700',
        lineHeight: '1.4',
        textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
      });
      banner.append(caseLabel, actionLabel);
      document.body.appendChild(banner);

      const controlFor = (target: EventTarget | null) => {
        if (!(target instanceof Element)) {
          return null;
        }
        return target.closest(
          'button, a, input, select, textarea, [role="button"], [role="link"]',
        ) as HTMLElement | null;
      };

      const controlName = (control: HTMLElement) =>
        (
          control.getAttribute('aria-label') ||
          control.getAttribute('placeholder') ||
          control.innerText ||
          control.getAttribute('title') ||
          control.tagName.toLowerCase()
        )
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 72);

      const showAction = (action: string, control?: HTMLElement | null) => {
        actionNumber += 1;
        actionLabel.textContent = `STEP ${String(actionNumber).padStart(2, '0')} · ${action}`;

        if (highlightedElement) {
          Object.assign(highlightedElement.style, originalHighlightStyle);
        }

        highlightedElement = control ?? null;
        if (highlightedElement) {
          originalHighlightStyle = {
            outline: highlightedElement.style.outline,
            outlineOffset: highlightedElement.style.outlineOffset,
            boxShadow: highlightedElement.style.boxShadow,
          };
          highlightedElement.style.outline = '5px solid #ffd400';
          highlightedElement.style.outlineOffset = '3px';
          highlightedElement.style.boxShadow =
            '0 0 0 8px rgba(255, 212, 0, 0.48), 0 0 26px 10px rgba(255, 191, 0, 0.78)';
        } else {
          originalHighlightStyle = null;
        }
      };

      showAction(`เริ่มทดสอบ · ${location.pathname}`);
      document.addEventListener(
        'pointerdown',
        (event) => {
          const control = controlFor(event.target);
          if (control) {
            showAction(`คลิก: ${controlName(control)}`, control);
          }
        },
        true,
      );
      document.addEventListener(
        'input',
        (event) => {
          const control = controlFor(event.target);
          if (control) {
            showAction(`กรอกข้อมูล: ${controlName(control)}`, control);
          }
        },
        true,
      );
      document.addEventListener(
        'change',
        (event) => {
          const control = controlFor(event.target);
          if (control) {
            showAction(`เปลี่ยนค่า: ${controlName(control)}`, control);
          }
        },
        true,
      );
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', installOverlay, { once: true });
    } else {
      installOverlay();
    }
  }, testTitle);
}
