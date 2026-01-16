/**
 * Document Sandbox Code for RepurposeAI
 * 
 * This code runs in the document sandbox and has access to the
 * Adobe Express Document SDK for creating and manipulating pages.
 */

import addOnSandboxSdk from "add-on-sdk-document-sandbox";
import { editor, colorUtils, constants } from "express-document-sdk";

const { runtime } = addOnSandboxSdk.instance;

// Slide dimensions (1080x1080 for Instagram carousel)
const SLIDE_WIDTH = 1080;
const SLIDE_HEIGHT = 1080;

// Color utility functions
function hexToColor(hex, alpha = 1) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return colorUtils.fromRGB(
      parseInt(result[1], 16) / 255,
      parseInt(result[2], 16) / 255,
      parseInt(result[3], 16) / 255,
      alpha
    );
  }
  return colorUtils.fromRGB(0.2, 0.2, 0.3, alpha); // Default dark color
}

// Text wrapping helper
function wrapText(text, maxCharsPerLine = 40) {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';
  
  words.forEach(word => {
    if ((currentLine + word).length <= maxCharsPerLine) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  });
  if (currentLine) lines.push(currentLine);
  
  return lines.join('\n');
}

// Create a rounded rectangle
function createRoundedRect(width, height, x, y, fillColor, cornerRadius = 20) {
  const rect = editor.createRectangle();
  rect.width = width;
  rect.height = height;
  rect.translation = { x, y };
  rect.fill = editor.makeColorFill(fillColor);
  rect.setUniformCornerRadius(cornerRadius);
  return rect;
}

// Create text node with styling
function createStyledText(content, x, y, fontSize = 32, color = null) {
  if (!content) return null;
  
  const textNode = editor.createText(content);
  textNode.setPositionInParent({ x, y }, textNode.topLeftLocal);
  
  // Apply character styles
  textNode.fullContent.applyCharacterStyles({
    fontSize: fontSize,
    color: color || colorUtils.fromRGB(1, 1, 1, 1), // White by default
  });
  
  return textNode;
}

// ====== Slide Creation Functions ======

async function createTitleSlide(artboard, slide, brand) {
  const colors = brand.colors || { primary: '#6366f1', secondary: '#a855f7', text: '#ffffff', accent: '#22d3ee' };
  
  // Background
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Decorative circles
  const circle1 = editor.createEllipse();
  circle1.rx = 200;
  circle1.ry = 200;
  circle1.translation = { x: -100, y: -100 };
  circle1.fill = editor.makeColorFill(hexToColor(colors.secondary, 0.3));
  artboard.children.append(circle1);
  
  const circle2 = editor.createEllipse();
  circle2.rx = 150;
  circle2.ry = 150;
  circle2.translation = { x: SLIDE_WIDTH - 100, y: SLIDE_HEIGHT - 100 };
  circle2.fill = editor.makeColorFill(hexToColor(colors.accent, 0.3));
  artboard.children.append(circle2);
  
  // Main title
  if (slide.headline) {
    const wrappedTitle = wrapText(slide.headline, 20);
    const title = createStyledText(wrappedTitle, 80, SLIDE_HEIGHT / 2 - 100, 72, hexToColor(colors.text));
    if (title) {
      title.textAlignment = constants.TextAlignment.center;
      artboard.children.append(title);
    }
  }
  
  // Subtitle/body
  if (slide.body) {
    const wrappedBody = wrapText(slide.body, 35);
    const subtitle = createStyledText(wrappedBody, 80, SLIDE_HEIGHT / 2 + 60, 28, hexToColor(colors.text, 0.8));
    if (subtitle) {
      subtitle.textAlignment = constants.TextAlignment.center;
      artboard.children.append(subtitle);
    }
  }
  
  // Page indicator
  const indicator = createStyledText('SWIPE →', SLIDE_WIDTH - 200, SLIDE_HEIGHT - 80, 18, hexToColor(colors.text, 0.6));
  if (indicator) artboard.children.append(indicator);
}

async function createContentSlide(artboard, slide, brand, index) {
  const colors = brand.colors || { primary: '#1e1b4b', secondary: '#6366f1', text: '#ffffff', accent: '#22d3ee' };
  
  // Background
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Top accent bar
  const accentBar = createRoundedRect(SLIDE_WIDTH - 160, 8, 80, 80, hexToColor(colors.accent), 4);
  artboard.children.append(accentBar);
  
  // Slide number badge
  const badge = createRoundedRect(60, 60, 80, 120, hexToColor(colors.secondary), 12);
  artboard.children.append(badge);
  
  const badgeText = createStyledText(`${index + 1}`, 100, 135, 28, hexToColor(colors.text));
  if (badgeText) artboard.children.append(badgeText);
  
  // Headline
  if (slide.headline) {
    const wrappedHeadline = wrapText(slide.headline, 28);
    const headline = createStyledText(wrappedHeadline, 160, 130, 42, hexToColor(colors.text));
    if (headline) artboard.children.append(headline);
  }
  
  // Content card
  const contentCard = createRoundedRect(SLIDE_WIDTH - 160, 600, 80, 280, hexToColor('#ffffff', 0.08), 24);
  artboard.children.append(contentCard);
  
  // Body text
  if (slide.body) {
    const wrappedBody = wrapText(slide.body, 45);
    const body = createStyledText(wrappedBody, 120, 320, 24, hexToColor(colors.text, 0.9));
    if (body) artboard.children.append(body);
  }
  
  // Bullet points
  if (slide.bullets && slide.bullets.length > 0) {
    let bulletY = slide.body ? 550 : 320;
    slide.bullets.slice(0, 5).forEach((bullet, i) => {
      const bulletPoint = createStyledText(`• ${bullet}`, 120, bulletY, 20, hexToColor(colors.text, 0.85));
      if (bulletPoint) artboard.children.append(bulletPoint);
      bulletY += 45;
    });
  }
}

async function createQuoteSlide(artboard, slide, brand) {
  const colors = brand.colors || { primary: '#0f172a', secondary: '#f59e0b', text: '#ffffff', accent: '#22d3ee' };
  
  // Gradient-like background using rectangles
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Decorative quote marks background
  const quoteDecor = createStyledText('"', 60, 100, 200, hexToColor(colors.secondary, 0.15));
  if (quoteDecor) artboard.children.append(quoteDecor);
  
  // Quote content card
  const quoteCard = createRoundedRect(SLIDE_WIDTH - 160, 500, 80, SLIDE_HEIGHT / 2 - 250, hexToColor('#ffffff', 0.05), 32);
  artboard.children.append(quoteCard);
  
  // Opening quote mark
  const openQuote = createStyledText('"', 100, SLIDE_HEIGHT / 2 - 200, 80, hexToColor(colors.secondary));
  if (openQuote) artboard.children.append(openQuote);
  
  // Quote text
  if (slide.headline) {
    const wrappedQuote = wrapText(slide.headline, 35);
    const quote = createStyledText(wrappedQuote, 120, SLIDE_HEIGHT / 2 - 80, 32, hexToColor(colors.text));
    if (quote) {
      quote.textAlignment = constants.TextAlignment.left;
      artboard.children.append(quote);
    }
  }
  
  // Attribution
  if (slide.source || slide.body) {
    const attribution = createStyledText(`— ${slide.source || slide.body}`, 120, SLIDE_HEIGHT / 2 + 150, 24, hexToColor(colors.accent));
    if (attribution) artboard.children.append(attribution);
  }
  
  // Decorative line
  const line = createRoundedRect(200, 4, 120, SLIDE_HEIGHT / 2 + 120, hexToColor(colors.secondary), 2);
  artboard.children.append(line);
}

async function createStatsSlide(artboard, slide, brand) {
  const colors = brand.colors || { primary: '#0c0a09', secondary: '#f59e0b', text: '#ffffff', accent: '#10b981' };
  
  // Background
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Decorative elements
  const decorCircle = editor.createEllipse();
  decorCircle.rx = 300;
  decorCircle.ry = 300;
  decorCircle.translation = { x: SLIDE_WIDTH / 2, y: SLIDE_HEIGHT / 2 };
  decorCircle.fill = editor.makeColorFill(hexToColor(colors.secondary, 0.1));
  artboard.children.append(decorCircle);
  
  // Stats container
  const statsCard = createRoundedRect(700, 400, (SLIDE_WIDTH - 700) / 2, (SLIDE_HEIGHT - 400) / 2, hexToColor('#ffffff', 0.05), 40);
  artboard.children.append(statsCard);
  
  // Main stat value
  if (slide.stat_value) {
    const statValue = createStyledText(slide.stat_value, SLIDE_WIDTH / 2 - 150, SLIDE_HEIGHT / 2 - 100, 120, hexToColor(colors.secondary));
    if (statValue) {
      statValue.textAlignment = constants.TextAlignment.center;
      artboard.children.append(statValue);
    }
  }
  
  // Stat label
  if (slide.headline) {
    const wrappedLabel = wrapText(slide.headline, 30);
    const statLabel = createStyledText(wrappedLabel, SLIDE_WIDTH / 2 - 200, SLIDE_HEIGHT / 2 + 60, 32, hexToColor(colors.text));
    if (statLabel) {
      statLabel.textAlignment = constants.TextAlignment.center;
      artboard.children.append(statLabel);
    }
  }
  
  // Context/body
  if (slide.body) {
    const wrappedBody = wrapText(slide.body, 50);
    const context = createStyledText(wrappedBody, 100, SLIDE_HEIGHT - 180, 20, hexToColor(colors.text, 0.7));
    if (context) artboard.children.append(context);
  }
}

async function createListSlide(artboard, slide, brand) {
  const colors = brand.colors || { primary: '#1a1a2e', secondary: '#6366f1', text: '#ffffff', accent: '#22d3ee' };
  
  // Background
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Header area
  const headerBg = createRoundedRect(SLIDE_WIDTH - 100, 180, 50, 50, hexToColor(colors.secondary, 0.2), 24);
  artboard.children.append(headerBg);
  
  // Headline
  if (slide.headline) {
    const headline = createStyledText(slide.headline, 100, 100, 42, hexToColor(colors.text));
    if (headline) artboard.children.append(headline);
  }
  
  // Introduction text
  if (slide.list_intro) {
    const intro = createStyledText(slide.list_intro, 100, 170, 22, hexToColor(colors.text, 0.8));
    if (intro) artboard.children.append(intro);
  }
  
  // List items
  const items = slide.bullets || slide.list_items || [];
  let itemY = 280;
  const itemSpacing = 120;
  
  items.slice(0, 6).forEach((item, i) => {
    // Item background card
    const itemBg = createRoundedRect(SLIDE_WIDTH - 160, 100, 80, itemY, hexToColor('#ffffff', 0.05), 16);
    artboard.children.append(itemBg);
    
    // Number badge
    const numBadge = createRoundedRect(50, 50, 100, itemY + 25, hexToColor(colors.accent), 25);
    artboard.children.append(numBadge);
    
    const numText = createStyledText(`${i + 1}`, 118, itemY + 38, 22, hexToColor(colors.primary));
    if (numText) artboard.children.append(numText);
    
    // Item text
    const itemText = createStyledText(item.substring(0, 50) + (item.length > 50 ? '...' : ''), 170, itemY + 38, 22, hexToColor(colors.text));
    if (itemText) artboard.children.append(itemText);
    
    itemY += itemSpacing;
  });
}

async function createTipsSlide(artboard, slide, brand) {
  const colors = brand.colors || { primary: '#134e4a', secondary: '#14b8a6', text: '#ffffff', accent: '#fbbf24' };
  
  // Background
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Decorative element
  const decor = editor.createEllipse();
  decor.rx = 400;
  decor.ry = 400;
  decor.translation = { x: SLIDE_WIDTH + 100, y: -100 };
  decor.fill = editor.makeColorFill(hexToColor(colors.secondary, 0.1));
  artboard.children.append(decor);
  
  // Header
  if (slide.headline) {
    const headline = createStyledText(slide.headline, 80, 100, 48, hexToColor(colors.text));
    if (headline) artboard.children.append(headline);
  }
  
  // Tips icon badge
  const iconBadge = createRoundedRect(80, 80, SLIDE_WIDTH - 160, 90, hexToColor(colors.accent), 20);
  artboard.children.append(iconBadge);
  
  const tipIcon = createStyledText('💡', SLIDE_WIDTH - 140, 110, 40, hexToColor(colors.primary));
  if (tipIcon) artboard.children.append(tipIcon);
  
  // Tips list
  const tips = slide.tips || slide.bullets || [];
  let tipY = 220;
  
  tips.slice(0, 5).forEach((tip, i) => {
    // Tip card
    const tipCard = createRoundedRect(SLIDE_WIDTH - 160, 130, 80, tipY, hexToColor('#ffffff', 0.08), 20);
    artboard.children.append(tipCard);
    
    // Tip number
    const tipNum = createStyledText(`TIP ${i + 1}`, 110, tipY + 20, 14, hexToColor(colors.accent));
    if (tipNum) artboard.children.append(tipNum);
    
    // Tip text
    const wrappedTip = wrapText(tip, 45);
    const tipText = createStyledText(wrappedTip, 110, tipY + 50, 20, hexToColor(colors.text));
    if (tipText) artboard.children.append(tipText);
    
    tipY += 150;
  });
}

async function createCtaSlide(artboard, slide, brand) {
  const colors = brand.colors || { primary: '#6366f1', secondary: '#ec4899', text: '#ffffff', accent: '#10b981' };
  
  // Vibrant background
  artboard.fill = editor.makeColorFill(hexToColor(colors.primary));
  
  // Decorative circles
  const circle1 = editor.createEllipse();
  circle1.rx = 250;
  circle1.ry = 250;
  circle1.translation = { x: 100, y: SLIDE_HEIGHT };
  circle1.fill = editor.makeColorFill(hexToColor(colors.secondary, 0.3));
  artboard.children.append(circle1);
  
  const circle2 = editor.createEllipse();
  circle2.rx = 180;
  circle2.ry = 180;
  circle2.translation = { x: SLIDE_WIDTH - 50, y: 50 };
  circle2.fill = editor.makeColorFill(hexToColor(colors.accent, 0.3));
  artboard.children.append(circle2);
  
  // Main CTA headline
  if (slide.headline) {
    const wrappedHeadline = wrapText(slide.headline, 20);
    const headline = createStyledText(wrappedHeadline, SLIDE_WIDTH / 2 - 300, SLIDE_HEIGHT / 2 - 180, 56, hexToColor(colors.text));
    if (headline) {
      headline.textAlignment = constants.TextAlignment.center;
      artboard.children.append(headline);
    }
  }
  
  // Sub-message
  if (slide.body) {
    const wrappedBody = wrapText(slide.body, 40);
    const body = createStyledText(wrappedBody, SLIDE_WIDTH / 2 - 300, SLIDE_HEIGHT / 2, 24, hexToColor(colors.text, 0.9));
    if (body) {
      body.textAlignment = constants.TextAlignment.center;
      artboard.children.append(body);
    }
  }
  
  // CTA Button background
  const ctaButton = createRoundedRect(400, 70, (SLIDE_WIDTH - 400) / 2, SLIDE_HEIGHT / 2 + 120, hexToColor(colors.text), 35);
  artboard.children.append(ctaButton);
  
  // CTA Button text
  const ctaText = slide.cta_text || 'Get Started';
  const ctaLabel = createStyledText(ctaText, (SLIDE_WIDTH - 200) / 2, SLIDE_HEIGHT / 2 + 142, 24, hexToColor(colors.primary));
  if (ctaLabel) artboard.children.append(ctaLabel);
  
  // Benefits list if available
  if (slide.benefits && slide.benefits.length > 0) {
    let benefitY = SLIDE_HEIGHT / 2 + 230;
    slide.benefits.slice(0, 3).forEach((benefit, i) => {
      const benefitText = createStyledText(`✓ ${benefit}`, 200, benefitY, 18, hexToColor(colors.text, 0.9));
      if (benefitText) artboard.children.append(benefitText);
      benefitY += 35;
    });
  }
}

// ====== Main API exposed to UI ======

function start() {
  runtime.exposeApi({
    // Log helper for debugging
    log(...args) {
      console.log('[DocumentSandbox]', ...args);
    },

    // Create a complete carousel from slides data
    async createCarousel(slides, brand) {
      console.log('[DocumentSandbox] Creating carousel with', slides.length, 'slides');
      
      try {
        for (let i = 0; i < slides.length; i++) {
          const slide = slides[i];
          
          // Create new page (first page uses existing)
          let page;
          if (i === 0) {
            // Use current page or create if needed
            page = editor.context.currentPage;
          } else {
            // Add new page
            page = editor.documentRoot.pages.addPage({
              width: SLIDE_WIDTH,
              height: SLIDE_HEIGHT
            });
          }
          
          // Get the artboard to add content to
          const artboard = page.artboards.first;
          
          // Create slide content based on type
          switch (slide.type?.toLowerCase()) {
            case 'title':
              await createTitleSlide(artboard, slide, brand);
              break;
            case 'quote':
              await createQuoteSlide(artboard, slide, brand);
              break;
            case 'stats':
              await createStatsSlide(artboard, slide, brand);
              break;
            case 'list':
              await createListSlide(artboard, slide, brand);
              break;
            case 'tips':
              await createTipsSlide(artboard, slide, brand);
              break;
            case 'cta':
              await createCtaSlide(artboard, slide, brand);
              break;
            default:
              await createContentSlide(artboard, slide, brand, i);
          }
          
          console.log(`[DocumentSandbox] Created slide ${i + 1}/${slides.length}: ${slide.type || 'content'}`);
        }
        
        console.log('[DocumentSandbox] Carousel creation complete!');
        return { success: true, slideCount: slides.length };
      } catch (error) {
        console.error('[DocumentSandbox] Error creating carousel:', error);
        return { success: false, error: error.message };
      }
    },

    // Create a single slide on the current page
    async createSingleSlide(slide, brand) {
      console.log('[DocumentSandbox] Creating single slide:', slide.type);
      
      try {
        const artboard = editor.context.insertionParent;
        
        switch (slide.type?.toLowerCase()) {
          case 'title':
            await createTitleSlide(artboard, slide, brand);
            break;
          case 'quote':
            await createQuoteSlide(artboard, slide, brand);
            break;
          case 'stats':
            await createStatsSlide(artboard, slide, brand);
            break;
          case 'list':
            await createListSlide(artboard, slide, brand);
            break;
          case 'tips':
            await createTipsSlide(artboard, slide, brand);
            break;
          case 'cta':
            await createCtaSlide(artboard, slide, brand);
            break;
          default:
            await createContentSlide(artboard, slide, brand, 0);
        }
        
        return { success: true };
      } catch (error) {
        console.error('[DocumentSandbox] Error creating slide:', error);
        return { success: false, error: error.message };
      }
    },

    // Add new page with content
    async addPage(slide, brand) {
      try {
        const page = editor.documentRoot.pages.addPage({
          width: SLIDE_WIDTH,
          height: SLIDE_HEIGHT
        });
        
        const artboard = page.artboards.first;
        
        switch (slide.type?.toLowerCase()) {
          case 'title':
            await createTitleSlide(artboard, slide, brand);
            break;
          case 'quote':
            await createQuoteSlide(artboard, slide, brand);
            break;
          case 'stats':
            await createStatsSlide(artboard, slide, brand);
            break;
          case 'list':
            await createListSlide(artboard, slide, brand);
            break;
          case 'tips':
            await createTipsSlide(artboard, slide, brand);
            break;
          case 'cta':
            await createCtaSlide(artboard, slide, brand);
            break;
          default:
            await createContentSlide(artboard, slide, brand, 0);
        }
        
        return { success: true, pageId: page.id };
      } catch (error) {
        console.error('[DocumentSandbox] Error adding page:', error);
        return { success: false, error: error.message };
      }
    },

    // Get document info
    getDocumentInfo() {
      try {
        const pages = editor.documentRoot.pages;
        return {
          pageCount: pages.length,
          currentPage: editor.context.currentPage ? {
            width: editor.context.currentPage.width,
            height: editor.context.currentPage.height
          } : null
        };
      } catch (error) {
        return { error: error.message };
      }
    }
  });
}

start();

