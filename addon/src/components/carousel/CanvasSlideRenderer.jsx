import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';

// Canvas Slide Renderer - Professional PPT slides with proper spacing
const CanvasSlideRenderer = forwardRef(({ slide, brand, slideIndex, width = 1080, height = 1080 }, ref) => {
  const canvasRef = useRef(null);
  const [isRendered, setIsRendered] = useState(false);

  useImperativeHandle(ref, () => ({
    getCanvas: () => canvasRef.current,
    getDataUrl: (format = 'png') => canvasRef.current?.toDataURL(`image/${format}`, 1.0),
    getBlob: (format = 'png') => new Promise(resolve => {
      canvasRef.current?.toBlob(resolve, `image/${format}`, 1.0);
    }),
  }));

  useEffect(() => {
    if (!canvasRef.current || !slide || !brand) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    canvas.width = width;
    canvas.height = height;
    
    renderSlide(ctx, slide, brand, slideIndex, width, height);
    setIsRendered(true);
  }, [slide, brand, slideIndex, width, height]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ display: 'none' }}
      width={width}
      height={height}
    />
  );
});

// Layout constants for consistent spacing
const LAYOUT = {
  margin: 80,           // Outer margin
  padding: 40,          // Inner padding
  gap: {
    xs: 12,             // Extra small gap
    sm: 20,             // Small gap
    md: 32,             // Medium gap
    lg: 48,             // Large gap
    xl: 64,             // Extra large gap
  },
  radius: {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  }
};

// Main render function
function renderSlide(ctx, slide, brand, slideIndex, width, height) {
  const defaultColors = {
    primary: '#6366F1',
    secondary: '#8B5CF6', 
    accent: '#F59E0B',
    background: '#FFFFFF',
    text: '#1F2937',
  };
  
  const defaultTypography = {
    heading_font: 'Montserrat',
    body_font: 'Inter',
  };
  
  const colors = { ...defaultColors, ...brand?.colors };
  const typography = { ...defaultTypography, ...brand?.typography };
  
  ctx.clearRect(0, 0, width, height);
  
  // Draw background
  drawBackground(ctx, colors, slideIndex, width, height);
  
  // Draw accent decorations
  drawAccents(ctx, colors, width, height);
  
  // Render content based on type
  switch (slide.type) {
    case 'title':
      renderTitleSlide(ctx, slide, colors, typography, width, height);
      break;
    case 'content':
      renderContentSlide(ctx, slide, colors, typography, width, height);
      break;
    case 'stats':
      renderStatsSlide(ctx, slide, colors, typography, width, height);
      break;
    case 'list':
      renderListSlide(ctx, slide, colors, typography, width, height);
      break;
    case 'quote':
      renderQuoteSlide(ctx, slide, colors, typography, width, height);
      break;
    case 'tips':
      renderTipsSlide(ctx, slide, colors, typography, width, height);
      break;
    case 'cta':
      renderCtaSlide(ctx, slide, colors, typography, width, height);
      break;
    default:
      renderContentSlide(ctx, slide, colors, typography, width, height);
  }
  
  // Slide number
  drawSlideNumber(ctx, slideIndex, width, height);
}

// Background with gradient
function drawBackground(ctx, colors, slideIndex, width, height) {
  const angles = [135, 150, 120, 160, 140];
  const angle = angles[slideIndex % angles.length];
  const angleRad = (angle * Math.PI) / 180;
  
  const gradient = ctx.createLinearGradient(
    width / 2 - Math.cos(angleRad) * width * 0.8,
    height / 2 - Math.sin(angleRad) * height * 0.8,
    width / 2 + Math.cos(angleRad) * width * 0.8,
    height / 2 + Math.sin(angleRad) * height * 0.8
  );
  
  gradient.addColorStop(0, colors.primary);
  gradient.addColorStop(1, colors.secondary);
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Subtle overlay
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0, 0, width, height);
}

// Subtle accent decorations
function drawAccents(ctx, colors, width, height) {
  ctx.save();
  
  // Top-right glow
  ctx.globalAlpha = 0.1;
  const glow1 = ctx.createRadialGradient(width - 100, 100, 0, width - 100, 100, 400);
  glow1.addColorStop(0, '#ffffff');
  glow1.addColorStop(1, 'transparent');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);
  
  // Bottom-left glow
  ctx.globalAlpha = 0.08;
  const glow2 = ctx.createRadialGradient(100, height - 100, 0, 100, height - 100, 350);
  glow2.addColorStop(0, colors.accent);
  glow2.addColorStop(1, 'transparent');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);
  
  // Left accent bar
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = colors.accent;
  roundedRect(ctx, LAYOUT.margin - 20, LAYOUT.margin, 4, 100, 2);
  ctx.fill();
  
  ctx.restore();
}

// ==================== TITLE SLIDE ====================
function renderTitleSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const contentWidth = width - LAYOUT.margin * 2;
  
  // Calculate vertical center
  const contentStartY = height * 0.35;
  
  // Accent bar above title
  ctx.save();
  ctx.fillStyle = colors.accent;
  roundedRect(ctx, centerX - 50, contentStartY - LAYOUT.gap.xl, 100, 5, 2);
  ctx.fill();
  ctx.restore();
  
  // Main headline
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.floor(width * 0.05)}px "${typography.heading_font}", system-ui`;
  ctx.shadowColor = 'rgba(0,0,0,0.15)';
  ctx.shadowBlur = 20;
  
  const headlineEndY = wrapTextCentered(
    ctx, 
    slide.headline || 'Your Title Here', 
    centerX, 
    contentStartY, 
    contentWidth - LAYOUT.padding * 2, 
    Math.floor(width * 0.065)
  );
  ctx.restore();
  
  // Subheadline with proper gap
  if (slide.subheadline) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = `${Math.floor(width * 0.024)}px "${typography.body_font}", system-ui`;
    
    wrapTextCentered(
      ctx, 
      slide.subheadline, 
      centerX, 
      headlineEndY + LAYOUT.gap.lg, 
      contentWidth - LAYOUT.padding * 4, 
      Math.floor(width * 0.035)
    );
    ctx.restore();
  }
  
  // Bottom decoration
  ctx.save();
  ctx.globalAlpha = 0.6;
  const dotsY = height - LAYOUT.margin - LAYOUT.gap.lg;
  [centerX - 24, centerX, centerX + 24].forEach((x, i) => {
    ctx.fillStyle = i === 0 ? colors.accent : 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.arc(x, dotsY, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

// ==================== CONTENT SLIDE ====================
function renderContentSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const contentWidth = width - LAYOUT.margin * 2;
  let currentY = LAYOUT.margin + LAYOUT.gap.md;
  
  // Icon badge
  const iconSize = 56;
  ctx.save();
  ctx.fillStyle = colors.accent;
  ctx.shadowColor = colors.accent + '40';
  ctx.shadowBlur = 20;
  roundedRect(ctx, centerX - iconSize/2, currentY, iconSize, iconSize, LAYOUT.radius.md);
  ctx.fill();
  ctx.restore();
  
  drawIcon(ctx, slide.icon || 'lightbulb', centerX, currentY + iconSize/2, 22, getContrastColor(colors.accent));
  currentY += iconSize + LAYOUT.gap.lg;
  
  // Headline
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.floor(width * 0.034)}px "${typography.heading_font}", system-ui`;
  
  currentY = wrapTextCentered(
    ctx, 
    slide.headline || 'Key Point', 
    centerX, 
    currentY, 
    contentWidth - LAYOUT.padding * 2, 
    Math.floor(width * 0.045)
  );
  ctx.restore();
  currentY += LAYOUT.gap.lg;
  
  // Body text
  if (slide.body) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = `${Math.floor(width * 0.021)}px "${typography.body_font}", system-ui`;
    
    currentY = wrapTextCentered(
      ctx, 
      slide.body, 
      centerX, 
      currentY, 
      contentWidth - LAYOUT.padding * 2, 
      Math.floor(width * 0.03)
    );
    ctx.restore();
    currentY += LAYOUT.gap.xl;
  }
  
  // Tips section
  if (slide.tips && slide.tips.length > 0) {
    const availableHeight = height - currentY - LAYOUT.margin - LAYOUT.gap.md;
    const tipHeight = 60;
    const maxTips = Math.min(slide.tips.length, Math.floor(availableHeight / (tipHeight + LAYOUT.gap.sm)));
    
    if (maxTips > 0) {
      // Divider line
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(LAYOUT.margin + LAYOUT.padding, currentY);
      ctx.lineTo(width - LAYOUT.margin - LAYOUT.padding, currentY);
      ctx.stroke();
      ctx.restore();
      currentY += LAYOUT.gap.md;
      
      slide.tips.slice(0, maxTips).forEach((tip, idx) => {
        const tipText = typeof tip === 'object' ? (tip.description || tip.title) : tip;
        const tipY = currentY + idx * (tipHeight + LAYOUT.gap.sm);
        
        // Tip card
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        roundedRect(ctx, LAYOUT.margin, tipY, contentWidth, tipHeight, LAYOUT.radius.md);
        ctx.fill();
        ctx.restore();
        
        // Check circle
        ctx.save();
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(LAYOUT.margin + LAYOUT.gap.lg, tipY + tipHeight/2, 14, 0, Math.PI * 2);
        ctx.fill();
        drawCheckmark(ctx, LAYOUT.margin + LAYOUT.gap.lg, tipY + tipHeight/2, 7, getContrastColor(colors.accent));
        ctx.restore();
        
        // Tip text
        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.font = `${Math.floor(width * 0.018)}px "${typography.body_font}", system-ui`;
        ctx.fillText(
          truncateText(ctx, tipText, contentWidth - LAYOUT.gap.lg * 3 - 28), 
          LAYOUT.margin + LAYOUT.gap.lg * 2 + 14, 
          tipY + tipHeight/2
        );
        ctx.restore();
      });
    }
  }
}

// ==================== STATS SLIDE ====================
function renderStatsSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  
  // Central glow effect
  ctx.save();
  ctx.globalAlpha = 0.15;
  const glow = ctx.createRadialGradient(centerX, centerY - 60, 0, centerX, centerY - 60, 300);
  glow.addColorStop(0, colors.accent);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
  
  // Main stat value
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.floor(width * 0.14)}px "${typography.heading_font}", system-ui`;
  ctx.shadowColor = 'rgba(0,0,0,0.2)';
  ctx.shadowBlur = 30;
  ctx.fillText(slide.stat_value || slide.headline || '100%', centerX, centerY - 80);
  ctx.restore();
  
  // Stat label
  if (slide.stat_label) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.font = `600 ${Math.floor(width * 0.026)}px "${typography.body_font}", system-ui`;
    ctx.fillText(slide.stat_label, centerX, centerY + LAYOUT.gap.md);
    ctx.restore();
  }
  
  // Comparison badge
  if (slide.comparison) {
    ctx.save();
    const badgeY = centerY + LAYOUT.gap.xl + LAYOUT.gap.md;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    roundedRect(ctx, centerX - 110, badgeY, 220, 40, 20);
    ctx.fill();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = `500 ${Math.floor(width * 0.016)}px "${typography.body_font}", system-ui`;
    ctx.fillText(slide.comparison, centerX, badgeY + 20);
    ctx.restore();
  }
  
  // Context text
  if (slide.stat_context) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = `${Math.floor(width * 0.019)}px "${typography.body_font}", system-ui`;
    
    const contextY = slide.comparison ? centerY + LAYOUT.gap.xl * 2 + LAYOUT.gap.lg : centerY + LAYOUT.gap.xl + LAYOUT.gap.lg;
    wrapTextCentered(ctx, slide.stat_context, centerX, contextY, width - LAYOUT.margin * 2 - LAYOUT.padding * 2, Math.floor(width * 0.028));
    ctx.restore();
  }
}

// ==================== LIST SLIDE ====================
function renderListSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const contentWidth = width - LAYOUT.margin * 2;
  let currentY = LAYOUT.margin + LAYOUT.gap.sm;
  
  // Headline
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.floor(width * 0.036)}px "${typography.heading_font}", system-ui`;
  
  currentY = wrapTextCentered(
    ctx, 
    slide.headline || 'Key Points', 
    centerX, 
    currentY, 
    contentWidth - LAYOUT.padding, 
    Math.floor(width * 0.046)
  );
  ctx.restore();
  currentY += LAYOUT.gap.md;
  
  // List intro
  if (slide.list_intro) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = `${Math.floor(width * 0.018)}px "${typography.body_font}", system-ui`;
    ctx.fillText(truncateText(ctx, slide.list_intro, contentWidth - LAYOUT.padding * 2), centerX, currentY);
    ctx.restore();
    currentY += LAYOUT.gap.lg;
  }
  
  // Calculate item dimensions
  const items = slide.items || [];
  const availableHeight = height - currentY - LAYOUT.margin - LAYOUT.gap.md;
  const maxItems = Math.min(items.length, 5);
  const itemGap = LAYOUT.gap.sm;
  const itemHeight = Math.min(100, Math.floor((availableHeight - itemGap * (maxItems - 1)) / maxItems));
  
  items.slice(0, maxItems).forEach((item, idx) => {
    const itemY = currentY + idx * (itemHeight + itemGap);
    
    // Item card
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    roundedRect(ctx, LAYOUT.margin, itemY, contentWidth, itemHeight, LAYOUT.radius.md);
    ctx.fill();
    ctx.restore();
    
    // Number badge
    const badgeSize = 40;
    ctx.save();
    ctx.fillStyle = colors.accent;
    roundedRect(ctx, LAYOUT.margin + LAYOUT.gap.md, itemY + (itemHeight - badgeSize) / 2, badgeSize, badgeSize, LAYOUT.radius.sm);
    ctx.fill();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = getContrastColor(colors.accent);
    ctx.font = `bold ${Math.floor(width * 0.02)}px "${typography.heading_font}", system-ui`;
    ctx.fillText(String(idx + 1), LAYOUT.margin + LAYOUT.gap.md + badgeSize / 2, itemY + itemHeight / 2);
    ctx.restore();
    
    // Item text
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = `${Math.floor(width * 0.019)}px "${typography.body_font}", system-ui`;
    
    const textX = LAYOUT.margin + LAYOUT.gap.md + badgeSize + LAYOUT.gap.md;
    const textMaxWidth = contentWidth - LAYOUT.gap.md * 3 - badgeSize - LAYOUT.gap.md;
    wrapText(ctx, item, textX, itemY + LAYOUT.gap.md + 5, textMaxWidth, Math.floor(width * 0.026));
    ctx.restore();
  });
}

// ==================== QUOTE SLIDE ====================
function renderQuoteSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const centerY = height / 2;
  const contentWidth = width - LAYOUT.margin * 2;
  
  // Large quote mark (decorative, positioned in corner)
  ctx.save();
  ctx.font = `bold 180px Georgia, serif`;
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.textAlign = 'left';
  ctx.fillText('"', LAYOUT.margin, LAYOUT.margin + 150);
  ctx.restore();
  
  // Quote text
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `italic ${Math.floor(width * 0.03)}px Georgia, "${typography.body_font}", serif`;
  ctx.shadowColor = 'rgba(0,0,0,0.1)';
  ctx.shadowBlur = 10;
  
  const quoteText = slide.headline ? `"${slide.headline}"` : '"Your quote here"';
  const quoteEndY = wrapTextCentered(ctx, quoteText, centerX, centerY - LAYOUT.gap.xl, contentWidth - LAYOUT.padding * 2, Math.floor(width * 0.042));
  ctx.restore();
  
  // Attribution
  if (slide.quote_attribution) {
    const attrY = quoteEndY + LAYOUT.gap.xl;
    
    // Decorative line
    ctx.save();
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX - 40, attrY);
    ctx.lineTo(centerX + 40, attrY);
    ctx.stroke();
    ctx.restore();
    
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = `600 ${Math.floor(width * 0.02)}px "${typography.body_font}", system-ui`;
    ctx.fillText(`— ${slide.quote_attribution}`, centerX, attrY + LAYOUT.gap.lg);
    ctx.restore();
  }
  
  // Context
  if (slide.context) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = `${Math.floor(width * 0.017)}px "${typography.body_font}", system-ui`;
    wrapTextCentered(ctx, slide.context, centerX, height - LAYOUT.margin - LAYOUT.gap.xl, contentWidth - LAYOUT.padding * 4, Math.floor(width * 0.024));
    ctx.restore();
  }
}

// ==================== TIPS SLIDE ====================
function renderTipsSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const contentWidth = width - LAYOUT.margin * 2;
  let currentY = LAYOUT.margin + LAYOUT.gap.sm;
  
  // Headline
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.floor(width * 0.034)}px "${typography.heading_font}", system-ui`;
  
  currentY = wrapTextCentered(
    ctx, 
    slide.headline || 'Pro Tips', 
    centerX, 
    currentY, 
    contentWidth - LAYOUT.padding, 
    Math.floor(width * 0.044)
  );
  ctx.restore();
  currentY += LAYOUT.gap.lg;
  
  // Tips
  const tips = slide.tips || [];
  const availableHeight = height - currentY - LAYOUT.margin - LAYOUT.gap.md;
  const maxTips = Math.min(tips.length, 4);
  const tipGap = LAYOUT.gap.md;
  const tipHeight = Math.min(130, Math.floor((availableHeight - tipGap * (maxTips - 1)) / maxTips));
  
  tips.slice(0, maxTips).forEach((tip, idx) => {
    const tipY = currentY + idx * (tipHeight + tipGap);
    const tipContent = typeof tip === 'object' ? tip : { title: '', description: tip };
    
    // Card background
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    roundedRect(ctx, LAYOUT.margin, tipY, contentWidth, tipHeight, LAYOUT.radius.md);
    ctx.fill();
    ctx.restore();
    
    // Number circle
    const circleX = LAYOUT.margin + LAYOUT.gap.lg;
    ctx.save();
    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(circleX, tipY + tipHeight / 2, 22, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = getContrastColor(colors.accent);
    ctx.font = `bold ${Math.floor(width * 0.018)}px "${typography.heading_font}", system-ui`;
    ctx.fillText(String(idx + 1), circleX, tipY + tipHeight / 2);
    ctx.restore();
    
    // Tip content
    const textX = circleX + LAYOUT.gap.lg + 22;
    const textMaxWidth = contentWidth - LAYOUT.gap.lg * 2 - 44 - LAYOUT.gap.md;
    
    ctx.save();
    ctx.textAlign = 'left';
    
    if (tipContent.title) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `600 ${Math.floor(width * 0.019)}px "${typography.heading_font}", system-ui`;
      ctx.fillText(truncateText(ctx, tipContent.title, textMaxWidth), textX, tipY + LAYOUT.gap.lg + 5);
      
      if (tipContent.description) {
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.font = `${Math.floor(width * 0.016)}px "${typography.body_font}", system-ui`;
        wrapText(ctx, tipContent.description, textX, tipY + LAYOUT.gap.lg + LAYOUT.gap.lg, textMaxWidth, Math.floor(width * 0.022));
      }
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = `${Math.floor(width * 0.018)}px "${typography.body_font}", system-ui`;
      wrapText(ctx, tipContent.description || tipContent, textX, tipY + LAYOUT.gap.md + 10, textMaxWidth, Math.floor(width * 0.025));
    }
    ctx.restore();
  });
}

// ==================== CTA SLIDE ====================
function renderCtaSlide(ctx, slide, colors, typography, width, height) {
  const centerX = width / 2;
  const contentWidth = width - LAYOUT.margin * 2;
  let currentY = height * 0.22;
  
  // Headline
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.floor(width * 0.04)}px "${typography.heading_font}", system-ui`;
  ctx.shadowColor = 'rgba(0,0,0,0.15)';
  ctx.shadowBlur = 15;
  
  currentY = wrapTextCentered(
    ctx, 
    slide.headline || 'Take Action', 
    centerX, 
    currentY, 
    contentWidth - LAYOUT.padding * 2, 
    Math.floor(width * 0.052)
  );
  ctx.restore();
  currentY += LAYOUT.gap.lg;
  
  // Body text
  if (slide.body) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = `${Math.floor(width * 0.021)}px "${typography.body_font}", system-ui`;
    
    currentY = wrapTextCentered(
      ctx, 
      slide.body, 
      centerX, 
      currentY, 
      contentWidth - LAYOUT.padding * 4, 
      Math.floor(width * 0.03)
    );
    ctx.restore();
    currentY += LAYOUT.gap.xl;
  }
  
  // Benefits
  if (slide.benefits && slide.benefits.length > 0) {
    const benefitCount = Math.min(slide.benefits.length, 3);
    const benefitGap = LAYOUT.gap.md;
    const totalBenefitsWidth = contentWidth - LAYOUT.padding * 2;
    const benefitWidth = (totalBenefitsWidth - benefitGap * (benefitCount - 1)) / benefitCount;
    
    slide.benefits.slice(0, benefitCount).forEach((benefit, idx) => {
      const benefitX = LAYOUT.margin + LAYOUT.padding + idx * (benefitWidth + benefitGap);
      
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      roundedRect(ctx, benefitX, currentY, benefitWidth, 50, LAYOUT.radius.lg);
      ctx.fill();
      
      // Checkmark
      ctx.fillStyle = colors.accent;
      ctx.beginPath();
      ctx.arc(benefitX + LAYOUT.gap.md + 12, currentY + 25, 12, 0, Math.PI * 2);
      ctx.fill();
      drawCheckmark(ctx, benefitX + LAYOUT.gap.md + 12, currentY + 25, 6, getContrastColor(colors.accent));
      
      // Text
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = `${Math.floor(width * 0.014)}px "${typography.body_font}", system-ui`;
      ctx.fillText(truncateText(ctx, benefit, benefitWidth - LAYOUT.gap.md * 2 - 36), benefitX + LAYOUT.gap.md + 32, currentY + 25);
      ctx.restore();
    });
    currentY += 50 + LAYOUT.gap.xl;
  }
  
  // Primary CTA button
  const btnWidth = 250;
  const btnHeight = 60;
  const btnY = Math.max(currentY, height - LAYOUT.margin - btnHeight - LAYOUT.gap.xl - 30);
  
  ctx.save();
  ctx.shadowColor = colors.accent + '50';
  ctx.shadowBlur = 25;
  ctx.fillStyle = colors.accent;
  roundedRect(ctx, centerX - btnWidth / 2, btnY, btnWidth, btnHeight, LAYOUT.radius.xl);
  ctx.fill();
  
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = getContrastColor(colors.accent);
  ctx.font = `bold ${Math.floor(width * 0.021)}px "${typography.body_font}", system-ui`;
  ctx.shadowBlur = 0;
  ctx.fillText(slide.cta_text || 'Get Started', centerX, btnY + btnHeight / 2);
  ctx.restore();
  
  // Secondary CTA
  if (slide.cta_secondary) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = `${Math.floor(width * 0.015)}px "${typography.body_font}", system-ui`;
    ctx.fillText(slide.cta_secondary, centerX, btnY + btnHeight + LAYOUT.gap.lg);
    ctx.restore();
  }
}

// ==================== SLIDE NUMBER ====================
function drawSlideNumber(ctx, slideIndex, width, height) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  roundedRect(ctx, width - 60, height - 45, 40, 28, 14);
  ctx.fill();
  
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = 'bold 13px system-ui';
  ctx.fillText(String(slideIndex + 1).padStart(2, '0'), width - 40, height - 31);
  ctx.restore();
}

// ==================== HELPER FUNCTIONS ====================

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY;
}

function wrapTextCentered(ctx, text, centerX, startY, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = startY;
  
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), centerX, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), centerX, currentY);
  return currentY;
}

function truncateText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let truncated = text;
  while (ctx.measureText(truncated + '...').width > maxWidth && truncated.length > 0) {
    truncated = truncated.slice(0, -1);
  }
  return truncated + '...';
}

function getContrastColor(hexColor) {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1F2937' : '#FFFFFF';
}

function drawIcon(ctx, iconName, x, y, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  switch (iconName) {
    case 'lightbulb':
      ctx.beginPath();
      ctx.arc(x, y - size * 0.15, size * 0.35, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - size * 0.2, y + size * 0.15);
      ctx.lineTo(x + size * 0.2, y + size * 0.15);
      ctx.stroke();
      break;
    case 'target':
      ctx.beginPath();
      ctx.arc(x, y, size * 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, size * 0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, size * 0.05, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'chart':
      ctx.fillRect(x - size * 0.25, y + size * 0.1, size * 0.15, size * 0.2);
      ctx.fillRect(x - size * 0.05, y - size * 0.1, size * 0.15, size * 0.4);
      ctx.fillRect(x + size * 0.15, y - size * 0.25, size * 0.15, size * 0.55);
      break;
    case 'star':
      drawStar(ctx, x, y, 5, size * 0.4, size * 0.2);
      ctx.fill();
      break;
    case 'zap':
      ctx.beginPath();
      ctx.moveTo(x + size * 0.1, y - size * 0.35);
      ctx.lineTo(x - size * 0.1, y);
      ctx.lineTo(x + size * 0.05, y);
      ctx.lineTo(x - size * 0.1, y + size * 0.35);
      ctx.lineTo(x + size * 0.1, y);
      ctx.lineTo(x - size * 0.05, y);
      ctx.closePath();
      ctx.fill();
      break;
    case 'rocket':
      ctx.beginPath();
      ctx.moveTo(x, y - size * 0.4);
      ctx.quadraticCurveTo(x + size * 0.3, y, x, y + size * 0.4);
      ctx.quadraticCurveTo(x - size * 0.3, y, x, y - size * 0.4);
      ctx.stroke();
      break;
    default:
      ctx.beginPath();
      ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
      ctx.stroke();
  }
  ctx.restore();
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = Math.PI / 2 * 3;
  const step = Math.PI / spikes;
  
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
}

function drawCheckmark(ctx, x, y, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size * 0.5, y);
  ctx.lineTo(x - size * 0.1, y + size * 0.4);
  ctx.lineTo(x + size * 0.6, y - size * 0.4);
  ctx.stroke();
  ctx.restore();
}

export default CanvasSlideRenderer;

// Export utility function
export async function renderAllSlides(slides, brand, width = 1080, height = 1080) {
  const canvases = [];
  
  for (let i = 0; i < slides.length; i++) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    renderSlide(ctx, slides[i], brand, i, width, height);
    canvases.push(canvas);
  }
  
  return canvases;
}
