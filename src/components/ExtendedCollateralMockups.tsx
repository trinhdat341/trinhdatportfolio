import { CaseStudy } from '../data/projects';
import {
  getMockupBrandColors,
  PROJECT_CUSTOM_APPAREL,
  PROJECT_CUSTOM_SIGNAGE,
  REAL_MOCKUP_PHOTOS,
} from '../utils/mockupInk';
import { DigitalUiShowcase } from './DigitalUiShowcase';
import { ProjectLogo } from './ProjectLogo';
import { RealPhotoFrame } from './RealPhotoFrame';

interface ExtendedCollateralMockupsProps {
  project: CaseStudy;
  kind: 'digital' | 'apparel' | 'signage';
  photoFilterClass: string;
}

export function ExtendedCollateralMockups({
  project,
  kind,
  photoFilterClass,
}: ExtendedCollateralMockupsProps) {
  const colors = getMockupBrandColors(project);
  const pattern = project.layoutAnalysis.pattern;

  if (kind === 'digital') {
    return <DigitalUiShowcase project={project} />;
  }

  if (kind === 'apparel') {
    const customApparelPath = PROJECT_CUSTOM_APPAREL[project.id];
    const isKhoraCharcoal = project.id === 'khora' && Boolean(customApparelPath);
    const isVuonSuongApron = project.id === 'vuon-suong' && Boolean(customApparelPath);
    const isDatDoApron = project.id === 'dat-do' && Boolean(customApparelPath);
    const isKhoi09Workwear = project.id === 'khoi-09' && Boolean(customApparelPath);
    const isTramMayBarista = project.id === 'tram-may' && Boolean(customApparelPath);
    const isVongAmApparel = project.id === 'vong-am' && Boolean(customApparelPath);

    return (
      <RealPhotoFrame
        project={project}
        imagePath={customApparelPath ?? REAL_MOCKUP_PHOTOS.apparelTote}
        imageAlt={
          isDatDoApron
            ? `Ảnh thực tế tạp dề vải bố nâu ca cao và túi kraft thương hiệu ${project.brandName}`
            : isVuonSuongApron
              ? `Ảnh thực tế túi tote vải lanh thực vật mộc và tạp dề vải lanh điều chế rêu thông ${project.brandName}`
              : isKhoi09Workwear
                ? `Ảnh thực tế áo khoác công trình và túi đựng bản vẽ A3 chống thấm ${project.brandName}`
                : isTramMayBarista
                  ? `Ảnh thực tế áo sơ mi pha chế cổ tàu cotton linen và túi giữ nhiệt quầy trà ${project.brandName}`
                  : isVongAmApparel
                    ? `Ảnh thực tế áo thun lưu diễn cotton nặng 300gsm xanh coban và túi đựng đĩa than 12 inch canvas thô ${project.brandName}`
                    : `Ảnh thực tế áo cotton đồng phục và túi vải canvas ${project.brandName}`
        }
        imageClassName={customApparelPath ? '' : photoFilterClass}
      >
        {isVuonSuongApron ? (
          <>
            {/* Left Unbleached Raw Oatmeal 320gsm Linen Botanical Tote Bag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-center px-[1.4cqw] text-center"
              style={{
                left: '14.8%',
                top: '36.5%',
                width: '31.5%',
                height: '34.5%',
                mixBlendMode: 'multiply',
                opacity: 0.9,
                color: colors.printInk,
              }}
            >
              <div
                className="flex h-full w-full flex-col items-center justify-between border px-[1.6cqw] py-[2.0cqw]"
                style={{ borderColor: 'rgba(19, 38, 27, 0.24)' }}
              >
                <span className="font-shell-mono font-semibold" style={{ fontSize: '0.62cqw', color: colors.printAccent }}>
                  VẢI LANH THỰC VẬT · 320GSM
                </span>
                <div className="flex flex-col items-center">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor={colors.printInk}
                    accentColor={colors.printAccent}
                    surfaceColor="#E3DACB"
                    decorative
                    className="h-[7.2cqw] w-[7.2cqw]"
                  />
                  <div
                    className="mt-[1.0cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.45cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                </div>
                <span className="font-shell-mono" style={{ fontSize: '0.64cqw', color: colors.printAccent }}>
                  {project.collateralSpecs.editionTag}
                </span>
              </div>
            </div>

            {/* Right Folded Dark Moss-Green 320gsm Linen Perfumer Apron Chest Embroidery */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-center px-[1.0cqw] text-center"
              style={{
                left: '58.8%',
                top: '40.0%',
                width: '26.5%',
                height: '21.0%',
                opacity: 0.94,
                color: '#F5F1E8',
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#F5F1E8"
                accentColor="#D9B36C"
                surfaceColor="#283E2B"
                decorative
                className="h-[4.6cqw] w-[4.6cqw]"
              />
              <div
                className="mt-[0.65cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '1.75cqw',
                  color: '#F5F1E8',
                }}
              >
                {project.brandName}
              </div>
              <div
                className="font-shell-mono mt-[0.38cqw] font-semibold"
                style={{ fontSize: '0.54cqw', color: '#D9B36C' }}
              >
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </>
        ) : isTramMayBarista ? (
          <>
            {/* Left Natural Linen Mandarin-Collar Barista Shirt — Left Chest Vermilion/Emerald Silkscreen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex items-center gap-[0.6cqw]"
              style={{
                left: '37.8%',
                top: '36.0%',
                width: '13.4%',
                height: '6.8%',
                mixBlendMode: 'multiply',
                opacity: 0.9,
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#064E3B"
                accentColor="#B91C1C"
                surfaceColor="#EDE7D9"
                decorative
                className="h-[2.7cqw] w-[2.7cqw] shrink-0"
              />
              <div className="min-w-0 leading-none">
                <div
                  className="font-bold truncate"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.08cqw',
                    color: '#064E3B',
                  }}
                >
                  {project.brandName}
                </div>
                <div className="font-shell-mono mt-[0.2cqw] truncate font-semibold" style={{ fontSize: '0.5cqw', color: '#B91C1C' }}>
                  PHA CHẾ · BẢO LỘC
                </div>
              </div>
            </div>

            {/* Right Structured Vertical Insulated Cold-Brew Tea Carrier Bag (Túi giữ nhiệt quầy trà) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.0cqw] py-[1.4cqw] text-center"
              style={{
                left: '64.6%',
                top: '41.2%',
                width: '17.2%',
                height: '33.6%',
                mixBlendMode: 'multiply',
                opacity: 0.92,
              }}
            >
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#B91C1C' }}>
                GIỮ NHIỆT · 4°C
              </span>

              <div className="flex flex-col items-center">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#064E3B"
                  accentColor="#B91C1C"
                  surfaceColor="#EFEADF"
                  decorative
                  className="h-[6.4cqw] w-[6.4cqw]"
                />
                <div
                  className="mt-[0.85cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '1.95cqw',
                    color: '#064E3B',
                  }}
                >
                  {project.brandName}
                </div>
              </div>

              <div
                className="font-shell-mono w-full border-t pt-[0.5cqw] font-semibold leading-tight"
                style={{
                  borderColor: 'rgba(185, 28, 28, 0.35)',
                  fontSize: '0.52cqw',
                  color: '#B91C1C',
                }}
              >
                TRÀ Ủ LẠNH 18 GIỜ · 2 CHAI
              </div>
            </div>
          </>
        ) : isKhoi09Workwear ? (
          <>
            {/* Left Charcoal Work Jacket — Left-Chest Direct Reflective Print & Compact Yellow Tag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-center gap-[0.45cqw]"
              style={{
                left: '31.9%',
                top: '35.8%',
                width: '9.2%',
                height: '8.5%',
                color: '#F4F4F6',
              }}
            >
              <div className="flex items-center gap-[0.45cqw]">
                <ProjectLogo
                  projectId={project.id}
                  inkColor="#F4F4F6"
                  accentColor="#FACC15"
                  surfaceColor="#494B4E"
                  decorative
                  className="h-[2.3cqw] w-[2.3cqw] shrink-0"
                />
                <div className="min-w-0 leading-none">
                  <div
                    className="font-bold"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '1.15cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.18cqw] font-bold" style={{ fontSize: '0.46cqw', color: '#FACC15' }}>
                    K09-A · ĐÀ NẴNG
                  </div>
                </div>
              </div>
              <div className="h-[2px] w-full" style={{ backgroundColor: '#FACC15', opacity: 0.88 }} />
            </div>

            {/* Right Horizontal Charcoal Waterproof Canvas A3 Blueprint Bag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[1.4cqw]"
              style={{
                left: '56.8%',
                top: '46.2%',
                width: '35.0%',
                height: '23.8%',
                color: '#F4F4F6',
              }}
            >
              <div className="flex items-start justify-between gap-[1.0cqw]">
                <div className="flex items-center gap-[1.0cqw]">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F4F4F6"
                    accentColor="#FACC15"
                    surfaceColor="#323438"
                    decorative
                    className="h-[5.0cqw] w-[5.0cqw] shrink-0"
                  />
                  <div>
                    <div
                      className="font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        letterSpacing: project.artisticFontTracking,
                        fontSize: '2.75cqw',
                      }}
                    >
                      {project.brandName}
                    </div>
                    <div className="font-shell-mono mt-[0.35cqw] font-semibold" style={{ fontSize: '0.68cqw', color: '#FACC15' }}>
                      HỒ SƠ BẢN VẼ CÔNG TRÌNH A3
                    </div>
                  </div>
                </div>

                {/* High-Visibility Safety Yellow Reflective Woven Badge */}
                <div
                  className="shrink-0 px-[0.75cqw] py-[0.42cqw] font-shell-mono font-bold"
                  style={{ backgroundColor: '#FACC15', color: '#141518', fontSize: '0.64cqw' }}
                >
                  K09-A · 420GSM
                </div>
              </div>

              <div
                className="font-shell-mono flex items-center justify-between border-t pt-[0.65cqw]"
                style={{ borderColor: 'rgba(244, 244, 246, 0.24)', fontSize: '0.66cqw' }}
              >
                <span>CANVAS CHỐNG THẤM · NHÃN PHẢN QUANG</span>
                <span className="font-bold" style={{ color: '#FACC15' }}>ĐÀ NẴNG</span>
              </div>
            </div>
          </>
        ) : isDatDoApron ? (
          <>
            {/* Woven Burlap Texture Displacement Filter for Authentic Fabric Print */}
            <svg aria-hidden="true" width="0" height="0" className="absolute">
              <defs>
                <filter id="datdo-apron-weave">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.9"
                    numOctaves="2"
                    seed="11"
                    result="noise"
                  />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" />
                </filter>
              </defs>
            </svg>

            {/* Left Cacao-Brown Burlap Roaster Apron Chest Print */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col items-center justify-center text-center"
              style={{
                left: '21.3%',
                top: '34.5%',
                width: '18.0%',
                height: '18.5%',
                mixBlendMode: 'screen',
                opacity: 0.8,
                color: '#EAD8C2',
                filter: 'url(#datdo-apron-weave)',
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor="#EAD8C2"
                accentColor="#F47C5B"
                surfaceColor="#080402"
                decorative
                className="h-[6.2cqw] w-[6.2cqw]"
              />
              <div
                className="mt-[0.8cqw] font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.05cqw',
                }}
              >
                {project.brandName}
              </div>
              <div
                className="font-shell-mono mt-[0.4cqw] font-semibold"
                style={{ fontSize: '0.62cqw', color: '#F47C5B' }}
              >
                {project.clientLocation}
              </div>
            </div>

            {/* Right Cream Kraft Tote Bag Print */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-center"
              style={{
                left: '61.2%',
                top: '41.5%',
                width: '28.0%',
                height: '36.5%',
                mixBlendMode: 'multiply',
                opacity: 0.9,
                color: colors.printInk,
              }}
            >
              <div
                className="flex h-full flex-col items-center justify-center border-[1.5px] p-[1.6cqw] text-center"
                style={{ borderColor: colors.printAccent }}
              >
                <ProjectLogo
                  projectId={project.id}
                  inkColor={colors.printInk}
                  accentColor={colors.printAccent}
                  surfaceColor={colors.lightMaterialBase}
                  decorative
                  className="h-[7.6cqw] w-[7.6cqw]"
                />
                <div
                  className="mt-[1.1cqw] font-bold leading-none"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    letterSpacing: project.artisticFontTracking,
                    fontSize: '2.55cqw',
                  }}
                >
                  {project.brandName}
                </div>
                <div
                  className="font-shell-mono mt-[0.65cqw] font-semibold"
                  style={{ fontSize: '0.7cqw', color: colors.printAccent }}
                >
                  {project.collateralSpecs.editionTag}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* T-Shirt Left-Chest Embroidery Lockup */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex items-center gap-[0.75cqw]"
              style={{
                left: isKhoraCharcoal ? '28.2%' : isVongAmApparel ? '32.6%' : '34.5%',
                top: isKhoraCharcoal ? '36.8%' : isVongAmApparel ? '33.5%' : '33.6%',
                width: isKhoraCharcoal ? '14.5%' : isVongAmApparel ? '12.5%' : '13.5%',
                height: isKhoraCharcoal ? '7.5%' : '6.5%',
                mixBlendMode: isKhoraCharcoal || isVongAmApparel ? 'normal' : 'multiply',
                opacity: isKhoraCharcoal ? 1 : isVongAmApparel ? 0.96 : 0.9,
              }}
            >
              <ProjectLogo
                projectId={project.id}
                inkColor={isKhoraCharcoal ? '#F7F7F5' : isVongAmApparel ? '#F8FAFC' : colors.printInk}
                accentColor={isKhoraCharcoal ? '#FF4D1C' : isVongAmApparel ? '#FF6B7D' : colors.printAccent}
                surfaceColor={isKhoraCharcoal ? '#1E1F21' : isVongAmApparel ? '#193368' : colors.lightMaterialBase}
                decorative
                className={isVongAmApparel ? 'h-[2.8cqw] w-[2.8cqw] shrink-0' : 'h-[3.1cqw] w-[3.1cqw] shrink-0'}
              />
              <div className="min-w-0 leading-none">
                <div
                  className="font-bold truncate"
                  style={{
                    fontFamily: project.artisticFontFamily,
                    fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                    letterSpacing: isKhoraCharcoal ? project.artisticFontTracking : undefined,
                    fontSize: isKhoraCharcoal ? '1.18cqw' : isVongAmApparel ? '1.1cqw' : '1.22cqw',
                    color: isKhoraCharcoal ? '#F7F7F5' : isVongAmApparel ? '#F8FAFC' : colors.printInk,
                  }}
                >
                  {project.brandName}
                </div>
                <div
                  className="font-shell-mono mt-[0.25cqw] truncate font-semibold"
                  style={{
                    fontSize: isKhoraCharcoal ? '0.6cqw' : isVongAmApparel ? '0.56cqw' : '0.62cqw',
                    color: isKhoraCharcoal ? '#FF4D1C' : isVongAmApparel ? '#FF6B7D' : colors.printAccent,
                  }}
                >
                  {project.clientLocation}
                </div>
              </div>
            </div>

            {/* Canvas Tote Bag Graphic — tailored composition per brand pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute flex flex-col justify-center"
              style={
                isKhoraCharcoal
                  ? {
                      left: '58.0%',
                      top: '42.0%',
                      width: '28.5%',
                      height: '30.5%',
                      paddingInline: '1.6cqw',
                      opacity: 1,
                      color: '#F7F7F5',
                    }
                  : isVongAmApparel
                    ? {
                        left: '62.2%',
                        top: '45.8%',
                        width: '26.7%',
                        height: '36.2%',
                        paddingInline: '1.3cqw',
                        mixBlendMode: 'multiply',
                        opacity: 0.92,
                        color: colors.printInk,
                      }
                    : {
                        left: '59.8%',
                        top: '44.0%',
                        width: '30.5%',
                        height: '41.0%',
                        paddingInline: '2cqw',
                        mixBlendMode: 'multiply',
                        opacity: 0.9,
                        color: colors.printInk,
                      }
              }
            >
              {isKhoraCharcoal ? (
                <div className="flex flex-col items-center justify-center text-center">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor="#F7F7F5"
                    accentColor="#FF4D1C"
                    surfaceColor="#18191B"
                    decorative
                    className="h-[7.8cqw] w-[7.8cqw]"
                  />
                  <div
                    className="mt-[1.3cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.45cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                  <div
                    className="font-shell-mono mt-[0.8cqw] font-semibold leading-snug"
                    style={{ fontSize: '0.74cqw', color: '#FF4D1C' }}
                  >
                    {project.collateralSpecs.editionTag}
                  </div>
                </div>
              ) : pattern === 'swiss-grid' ? (
                <div className="grid h-full w-full grid-cols-3 grid-rows-3 border" style={{ borderColor: colors.printInk }}>
                  <div className="flex items-center justify-center border-b border-r p-[0.6cqw]" style={{ borderColor: colors.printInk }}>
                    <ProjectLogo
                      projectId={project.id}
                      inkColor={colors.printInk}
                      accentColor={colors.printAccent}
                      surfaceColor={isVongAmApparel ? '#EFEADF' : colors.lightMaterialBase}
                      decorative
                      className={isVongAmApparel ? 'h-[4.8cqw] w-[4.8cqw]' : 'h-[5.4cqw] w-[5.4cqw]'}
                    />
                  </div>
                  <div className="col-span-2 border-b" style={{ borderColor: colors.printInk, backgroundColor: colors.printAccent }} />
                  <div className="col-span-3 flex items-center justify-center border-b text-center" style={{ borderColor: colors.printInk }}>
                    <span
                      className="font-bold leading-none"
                      style={{
                        fontFamily: project.artisticFontFamily,
                        fontSize: isVongAmApparel ? '2.4cqw' : '2.7cqw',
                      }}
                    >
                      {project.brandName}
                    </span>
                  </div>
                  <div className="col-span-2 flex items-center px-[0.8cqw] font-shell-mono" style={{ fontSize: isVongAmApparel ? '0.66cqw' : '0.72cqw' }}>
                    12" VINYL TOTE
                  </div>
                  <div className="border-l flex items-center justify-center font-shell-mono font-bold" style={{ borderColor: colors.printInk, fontSize: isVongAmApparel ? '0.66cqw' : '0.72cqw' }}>
                    VA-014
                  </div>
                </div>
              ) : pattern === 'brutalist-modular' ? (
                <div className="flex h-full flex-col justify-between border-t-[3px] pt-[1.5cqw]" style={{ borderColor: colors.printInk }}>
                  <div className="flex items-start justify-between">
                    <ProjectLogo
                      projectId={project.id}
                      inkColor={colors.printInk}
                      accentColor={colors.printAccent}
                      surfaceColor={colors.lightMaterialBase}
                      decorative
                      className="h-[7.6cqw] w-[7.6cqw]"
                    />
                    <span className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '4.0cqw', color: colors.printAccent }}>
                      09
                    </span>
                  </div>
                  <div>
                    <div className="font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '3.1cqw' }}>
                      {project.brandName}
                    </div>
                    <div className="font-shell-mono mt-[0.6cqw]" style={{ fontSize: '0.74cqw' }}>
                      ĐÀ NẴNG · BẢN VẼ A3
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <ProjectLogo
                    projectId={project.id}
                    inkColor={colors.printInk}
                    accentColor={colors.printAccent}
                    surfaceColor={colors.lightMaterialBase}
                    decorative
                    className="h-[9.0cqw] w-[9.0cqw]"
                  />
                  <div
                    className="mt-[1.4cqw] font-bold leading-none"
                    style={{
                      fontFamily: project.artisticFontFamily,
                      fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                      letterSpacing: project.artisticFontTracking,
                      fontSize: '2.85cqw',
                    }}
                  >
                    {project.brandName}
                  </div>
                  <div className="font-shell-mono mt-[0.8cqw]" style={{ fontSize: '0.76cqw', color: colors.printAccent }}>
                    {project.collateralSpecs.editionTag}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </RealPhotoFrame>
    );
  }

  // kind === 'signage'
  const customSignagePath = PROJECT_CUSTOM_SIGNAGE[project.id];
  const isKhoraSignage = project.id === 'khora' && Boolean(customSignagePath);
  const isVuonSuongSignage = project.id === 'vuon-suong' && Boolean(customSignagePath);
  const isKhoi09Signage = project.id === 'khoi-09' && Boolean(customSignagePath);
  const isTramMaySignage = project.id === 'tram-may' && Boolean(customSignagePath);
  const isDatDoSignage = project.id === 'dat-do' && Boolean(customSignagePath);
  const isVongAmSignage = project.id === 'vong-am' && Boolean(customSignagePath);

  if (isVuonSuongSignage) {
    return (
      <RealPhotoFrame
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế tranh thảo mộc A2 khung đồng thau mảnh và biển hiệu đồng thau xước mờ vòm cổ điển gắn tường đá ${project.brandName}`}
      >
        {/* Left Slim Brushed-Brass Framed A2 Botanical Exhibition Poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between p-[1.8cqw]"
          style={{
            left: '11.8%',
            top: '18.2%',
            width: '27.5%',
            height: '62.0%',
            transform: 'perspective(1100px) rotateY(11deg)',
            mixBlendMode: 'multiply',
            opacity: 0.92,
            color: colors.printInk,
          }}
        >
          <div
            className="flex h-full flex-col items-center justify-between border px-[1.5cqw] py-[2.1cqw] text-center"
            style={{ borderColor: colors.printAccent }}
          >
            <span className="font-shell-mono font-semibold" style={{ fontSize: '0.72cqw', color: colors.printAccent }}>
              ĐÀ LẠT · A2 · {project.year}
            </span>

            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor="#DFD8C5"
              decorative
              className="h-[6.6cqw] w-[6.6cqw]"
            />

            <div
              className="font-bold leading-[1.15]"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: 'italic',
                fontSize: '2.05cqw',
              }}
            >
              {project.collateralSpecs.posterHeadline}
            </div>

            <div className="flex w-full items-center justify-between border-t pt-[0.8cqw]" style={{ borderColor: 'rgba(19, 38, 27, 0.22)' }}>
              <div className="flex items-center gap-[0.3cqw]">
                {project.swatches.map((swatch) => (
                  <span
                    key={swatch.hex}
                    className="inline-block h-[0.9cqw] w-[1.5cqw] border"
                    style={{
                      backgroundColor: swatch.hex,
                      borderColor: 'rgba(19, 38, 27, 0.28)',
                    }}
                  />
                ))}
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw' }}>
                {project.brandName}
              </span>
            </div>
          </div>
        </div>

        {/* Right Arched-Top 4mm Brushed Antique-Brass Architectural Wall Plaque (Chemically Etched) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-between px-[1.2cqw] py-[1.4cqw] text-center"
          style={{
            left: '65.2%',
            top: '35.5%',
            width: '20.4%',
            height: '33.0%',
            mixBlendMode: 'multiply',
            opacity: 0.9,
            color: '#13261B',
          }}
        >
          <div className="font-shell-mono font-semibold" style={{ fontSize: '0.58cqw', color: '#2F2614' }}>
            {project.categoryLabel} · {project.year}
          </div>

          <div className="flex flex-col items-center">
            <ProjectLogo
              projectId={project.id}
              inkColor="#13261B"
              accentColor="#3A2D15"
              surfaceColor="#BFA97A"
              decorative
              className="h-[5.4cqw] w-[5.4cqw]"
            />
            <div
              className="mt-[0.75cqw] font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                fontSize: '2.05cqw',
                color: '#13261B',
              }}
            >
              {project.brandName}
            </div>
            <div className="mt-[0.4cqw] leading-snug" style={{ fontSize: '0.64cqw', color: '#1F2F24', opacity: 0.88 }}>
              {project.collateralSpecs.staffRoleLabel}
            </div>
          </div>

          <div
            className="font-shell-mono w-full border-t pt-[0.48cqw]"
            style={{
              fontSize: '0.54cqw',
              color: '#1F2F24',
              borderColor: 'rgba(19, 38, 27, 0.28)',
            }}
          >
            {project.collateralSpecs.studioAddress}
          </div>
        </div>
      </RealPhotoFrame>
    );
  }

  if (isDatDoSignage) {
    return (
      <RealPhotoFrame
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển gỗ óc chó khắc chìm khung đồng mặt tiền và áp phích triển lãm A2 ${project.brandName}`}
      >
        {/* Left Sunlit Brushed-Brass Framed A2 Exhibition Poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between p-[1.6cqw]"
          style={{
            left: '18.8%',
            top: '22.5%',
            width: '18.6%',
            height: '36.8%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
            color: colors.printInk,
          }}
        >
          <div className="flex items-start justify-between">
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor="#F5EFE1"
              decorative
              className="h-[4.2cqw] w-[4.2cqw]"
            />
            <span className="font-shell-mono font-semibold" style={{ fontSize: '0.68cqw', color: colors.printAccent }}>
              A2 · {project.year}
            </span>
          </div>

          <div
            className="font-bold leading-[1.12]"
            style={{
              fontFamily: project.artisticFontFamily,
              fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
              fontSize: '1.58cqw',
            }}
          >
            {project.collateralSpecs.posterHeadline}
          </div>

          <div className="flex items-center justify-between border-t pt-[0.65cqw]" style={{ borderColor: 'rgba(42, 21, 15, 0.22)' }}>
            <div className="flex items-center gap-[0.28cqw]">
              {project.swatches.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="inline-block h-[0.88cqw] w-[1.45cqw] border"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: 'rgba(42, 21, 15, 0.28)',
                  }}
                />
              ))}
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.68cqw' }}>
              {project.brandName}
            </span>
          </div>
        </div>

        {/* Right Oiled Dark Walnut & Brushed Brass Perimeter Wall Plaque */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.6cqw] py-[1.4cqw]"
          style={{
            left: '51.2%',
            top: '30.8%',
            width: '27.2%',
            height: '22.2%',
            opacity: 0.95,
            color: '#FDF6EE',
          }}
        >
          <div className="font-shell-mono text-center" style={{ fontSize: '0.64cqw', color: '#F47C5B' }}>
            {project.categoryLabel} · {project.year}
          </div>

          <div className="flex items-center justify-center gap-[1.25cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#FDF6EE"
              accentColor="#F47C5B"
              surfaceColor="#43271B"
              decorative
              className="h-[5.6cqw] w-[5.6cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.45cqw',
                  color: '#FDF6EE',
                }}
              >
                {project.brandName}
              </div>
              <div className="mt-[0.45cqw] leading-snug" style={{ fontSize: '0.72cqw', color: '#FDF6EE', opacity: 0.86 }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </div>

          <div
            className="font-shell-mono border-t pt-[0.5cqw] text-center"
            style={{
              fontSize: '0.62cqw',
              color: '#FDF6EE',
              opacity: 0.88,
              borderColor: 'rgba(253, 246, 238, 0.22)',
            }}
          >
            {project.collateralSpecs.studioAddress}
          </div>
        </div>
      </RealPhotoFrame>
    );
  }

  if (isKhoraSignage) {
    return (
      <RealPhotoFrame
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển hộp thép đen sơn tĩnh điện mặt tiền và áp phích phòng nghe A2 ${project.brandName}`}
      >
        {/* Left Matte-Black Powder-Coated Steel Signboard (Inset Inside 4 Corner Standoffs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[2.0cqw] py-[1.7cqw]"
          style={{
            left: '14.5%',
            top: '32.8%',
            width: '31.5%',
            height: '25.0%',
            opacity: 0.96,
            color: '#F7F7F5',
          }}
        >
          <div className="font-shell-mono text-center" style={{ fontSize: '0.68cqw', color: '#FF4D1C' }}>
            {project.categoryLabel} · {project.year}
          </div>

          <div className="flex items-center justify-center gap-[1.45cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#F7F7F5"
              accentColor="#FF4D1C"
              surfaceColor="#1B1B1B"
              decorative
              className="h-[6.6cqw] w-[6.6cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.65cqw',
                  color: '#F7F7F5',
                }}
              >
                {project.brandName}
              </div>
              <div className="mt-[0.5cqw] leading-snug" style={{ fontSize: '0.76cqw', color: '#F7F7F5', opacity: 0.84 }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </div>

          <div
            className="font-shell-mono border-t pt-[0.55cqw] text-center"
            style={{
              fontSize: '0.66cqw',
              color: '#F7F7F5',
              opacity: 0.85,
              borderColor: 'rgba(247, 247, 245, 0.2)',
            }}
          >
            {project.collateralSpecs.studioAddress}
          </div>
        </div>

        {/* Right Framed Warm Off-White A2 Listening Room Poster */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between p-[1.7cqw]"
          style={{
            left: '65.3%',
            top: '28.5%',
            width: '19.7%',
            height: '35.0%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
            color: colors.printInk,
          }}
        >
          <div className="flex items-start justify-between">
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor="#F2EFE8"
              decorative
              className="h-[4.3cqw] w-[4.3cqw]"
            />
            <span className="font-shell-mono font-semibold" style={{ fontSize: '0.7cqw', color: colors.printAccent }}>
              A2 · {project.year}
            </span>
          </div>

          <div
            className="font-bold leading-[1.12]"
            style={{
              fontFamily: project.artisticFontFamily,
              fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
              fontSize: '1.65cqw',
            }}
          >
            {project.collateralSpecs.posterHeadline}
          </div>

          <div className="flex items-center justify-between border-t pt-[0.7cqw]" style={{ borderColor: 'rgba(20, 21, 24, 0.2)' }}>
            <div className="flex items-center gap-[0.3cqw]">
              {project.swatches.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="inline-block h-[0.9cqw] w-[1.55cqw] border"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: 'rgba(20, 21, 24, 0.28)',
                  }}
                />
              ))}
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.72cqw' }}>
              {project.brandName}
            </span>
          </div>
        </div>
      </RealPhotoFrame>
    );
  }

  if (isTramMaySignage) {
    return (
      <RealPhotoFrame
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế đèn hộp tròn treo hiên gỗ và áp phích vụ Xuân A2 ${project.brandName}`}
      >
        {/* Left Hanging Circular Opal-Acrylic Lightbox Sign Under Wooden Eaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col items-center justify-center rounded-full text-center"
          style={{
            left: '17.6%',
            top: '23.8%',
            width: '18.8%',
            height: '29.2%',
            transform: 'perspective(900px) rotateY(22deg)',
            opacity: 0.94,
          }}
        >
          <ProjectLogo
            projectId={project.id}
            inkColor="#064E3B"
            accentColor="#B91C1C"
            surfaceColor="#F9F8F4"
            decorative
            className="h-[6.8cqw] w-[6.8cqw]"
          />
          <div
            className="mt-[0.75cqw] font-bold leading-none"
            style={{
              fontFamily: project.artisticFontFamily,
              letterSpacing: project.artisticFontTracking,
              fontSize: '2.05cqw',
              color: '#064E3B',
            }}
          >
            {project.brandName}
          </div>
          <div
            className="font-shell-mono mt-[0.45cqw] font-bold"
            style={{ fontSize: '0.6cqw', color: '#B91C1C' }}
          >
            TRÀ Ủ LẠNH · 18H
          </div>
        </div>

        {/* Right Slim Dark Frame Vertical Spring Harvest A2 Poster Above Tea Counter */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between p-[1.5cqw]"
          style={{
            left: '64.6%',
            top: '12.2%',
            width: '20.6%',
            height: '41.4%',
            mixBlendMode: 'multiply',
            opacity: 0.92,
            color: '#064E3B',
          }}
        >
          <div className="flex items-start justify-between border-b pb-[0.65cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.22)' }}>
            <ProjectLogo
              projectId={project.id}
              inkColor="#064E3B"
              accentColor="#B91C1C"
              surfaceColor="#F6F4EC"
              decorative
              className="h-[4.0cqw] w-[4.0cqw]"
            />
            <div className="text-right font-shell-mono leading-tight" style={{ fontSize: '0.62cqw', color: '#B91C1C' }}>
              <div className="font-bold">VỤ XUÂN · A2</div>
              <div>BẢO LỘC 2024</div>
            </div>
          </div>

          <div className="my-auto space-y-[0.8cqw]">
            <div className="grid grid-cols-2 gap-[0.45cqw] font-shell-mono font-bold" style={{ fontSize: '0.56cqw' }}>
              <div className="border px-[0.45cqw] py-[0.3cqw] text-center" style={{ borderColor: '#064E3B', color: '#064E3B' }}>
                LỤC TRÀ Ủ LẠNH
              </div>
              <div className="border px-[0.45cqw] py-[0.3cqw] text-center" style={{ borderColor: '#B91C1C', color: '#B91C1C' }}>
                HỒNG TRÀ Ô LONG
              </div>
            </div>

            <div
              className="font-bold leading-[1.12]"
              style={{
                fontFamily: project.artisticFontFamily,
                fontSize: '1.7cqw',
              }}
            >
              {project.collateralSpecs.posterHeadline}
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-[0.65cqw]" style={{ borderColor: 'rgba(6, 78, 59, 0.22)' }}>
            <div className="flex items-center gap-[0.3cqw]">
              {project.swatches.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="inline-block h-[0.85cqw] w-[1.4cqw] border"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: 'rgba(6, 78, 59, 0.28)',
                  }}
                />
              ))}
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.68cqw' }}>
              {project.brandName}
            </span>
          </div>
        </div>
      </RealPhotoFrame>
    );
  }

  if (isKhoi09Signage) {
    return (
      <RealPhotoFrame
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển bê tông đúc nổi gắn cột sảnh showroom và bản vẽ treo tường A2 ${project.brandName}`}
      >
        {/* Left Concrete Lobby Pillar Plaque (Cleanly Inset Inside the 4 Brass Standoffs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.4cqw] py-[1.3cqw]"
          style={{
            left: '14.2%',
            top: '37.2%',
            width: '28.0%',
            height: '24.8%',
            mixBlendMode: 'screen',
            opacity: 0.9,
            color: '#F4F4F6',
          }}
        >
          <div className="flex items-center justify-between font-shell-mono" style={{ fontSize: '0.68cqw', color: '#FACC15' }}>
            <span>KIẾN TRÚC &amp; VẬT LIỆU</span>
            <span>2024</span>
          </div>

          <div className="flex items-center justify-center gap-[1.3cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#F4F4F6"
              accentColor="#FACC15"
              surfaceColor="#0D0E10"
              decorative
              className="h-[6.4cqw] w-[6.4cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '3.05cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.4cqw]" style={{ fontSize: '0.66cqw', color: '#FACC15' }}>
                ĐÈN BÊ TÔNG ĐÚC KHUÔN · SHOWROOM
              </div>
            </div>
          </div>

          <div
            className="font-shell-mono flex items-center justify-between border-t pt-[0.55cqw]"
            style={{
              fontSize: '0.64cqw',
              borderColor: 'rgba(244, 244, 246, 0.22)',
            }}
          >
            <span>09 BẠCH ĐẰNG, ĐÀ NẴNG</span>
            <span style={{ color: '#FACC15' }}>K09-A</span>
          </div>
        </div>

        {/* Right Framed Dark Matte A2 Architectural Drawing Board */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between p-[1.25cqw]"
          style={{
            left: '66.8%',
            top: '34.4%',
            width: '16.8%',
            height: '31.2%',
            color: '#F4F4F6',
          }}
        >
          <div className="flex items-center justify-between border-b pb-[0.55cqw]" style={{ borderColor: 'rgba(244, 244, 246, 0.2)' }}>
            <ProjectLogo
              projectId={project.id}
              inkColor="#F4F4F6"
              accentColor="#FACC15"
              surfaceColor="#222428"
              decorative
              className="h-[2.8cqw] w-[2.8cqw]"
            />
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.62cqw', color: '#FACC15' }}>
              BẢN VẼ A2
            </span>
          </div>

          {/* Architectural Luminaire Elevation Blueprint SVG */}
          <div className="my-[0.4cqw] flex flex-1 items-center justify-center border p-[0.5cqw]" style={{ borderColor: 'rgba(244, 244, 246, 0.16)', backgroundColor: 'rgba(18, 20, 23, 0.55)' }}>
            <svg viewBox="0 0 120 110" className="h-full w-full" aria-hidden="true">
              {/* Dimension grid lines */}
              <line x1="12" y1="14" x2="108" y2="14" stroke="rgba(244,244,246,0.2)" strokeWidth="0.7" strokeDasharray="2 2" />
              <line x1="12" y1="92" x2="108" y2="92" stroke="rgba(244,244,246,0.28)" strokeWidth="0.8" />
              {/* Vertical & horizontal L-cantilever wireframe */}
              <rect x="26" y="20" width="16" height="68" fill="none" stroke="#F4F4F6" strokeWidth="1.4" />
              <rect x="42" y="20" width="46" height="16" fill="none" stroke="#F4F4F6" strokeWidth="1.4" />
              {/* 45-degree photometric beam wedge */}
              <polygon points="88,36 58,88 106,88" fill="#FACC15" fillOpacity="0.22" stroke="#FACC15" strokeWidth="1.1" strokeDasharray="3 2" />
              {/* Dimension annotations */}
              <text x="20" y="58" fill="rgba(244,244,246,0.65)" fontSize="6.5" fontFamily="monospace" transform="rotate(-90 20 58)" textAnchor="middle">
                380MM
              </text>
              <text x="65" y="11" fill="#FACC15" fontSize="6.5" fontFamily="monospace" textAnchor="middle">
                240MM · 45°
              </text>
            </svg>
          </div>

          <div
            className="font-bold leading-[1.08]"
            style={{
              fontFamily: project.artisticFontFamily,
              fontSize: '1.35cqw',
            }}
          >
            {project.collateralSpecs.posterHeadline}
          </div>

          <div className="mt-[0.5cqw] flex items-center justify-between border-t pt-[0.55cqw]" style={{ borderColor: 'rgba(244, 244, 246, 0.2)' }}>
            <div className="flex items-center gap-[0.3cqw]">
              {project.swatches.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="inline-block h-[0.75cqw] w-[1.3cqw] border"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: 'rgba(244, 244, 246, 0.3)',
                  }}
                />
              ))}
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.62cqw', color: '#FACC15' }}>
              {project.brandName}
            </span>
          </div>
        </div>
      </RealPhotoFrame>
    );
  }

  if (isVongAmSignage) {
    return (
      <RealPhotoFrame
        project={project}
        imagePath={customSignagePath}
        imageAlt={`Ảnh thực tế biển hộp neon dịu, bảng lịch diễn mặt tiền nhôm coban và áp phích lụa A2 của hãng đĩa ${project.brandName}`}
      >
        {/* Upper-Left Backlit Opal Acrylic Neon-Halo Lightbox Sign (Biển hộp neon dịu) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.5cqw] py-[1.2cqw]"
          style={{
            left: '26.3%',
            top: '20.0%',
            width: '22.1%',
            height: '14.9%',
            mixBlendMode: 'multiply',
            opacity: 0.94,
            color: '#0E2459',
          }}
        >
          <div className="flex items-center justify-between font-shell-mono font-bold" style={{ fontSize: '0.52cqw', color: '#C62840' }}>
            <span>NHÀ NGHE ĐĨA THAN · HÀ NỘI</span>
            <span>VA-014</span>
          </div>

          <div className="flex items-center justify-center gap-[1.0cqw]">
            <ProjectLogo
              projectId={project.id}
              inkColor="#0E2459"
              accentColor="#C62840"
              surfaceColor="#FFF8F2"
              decorative
              className="h-[4.2cqw] w-[4.2cqw] shrink-0"
            />
            <div className="min-w-0">
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: project.artisticFontFamily,
                  letterSpacing: project.artisticFontTracking,
                  fontSize: '2.05cqw',
                }}
              >
                {project.brandName}
              </div>
              <div className="font-shell-mono mt-[0.28cqw] font-semibold" style={{ fontSize: '0.56cqw', color: '#C62840' }}>
                {project.collateralSpecs.staffRoleLabel}
              </div>
            </div>
          </div>

          <div className="font-shell-mono flex justify-between border-t pt-[0.35cqw]" style={{ borderColor: 'rgba(14, 36, 89, 0.22)', fontSize: '0.5cqw' }}>
            <span>{project.collateralSpecs.studioAddress}</span>
            <span className="font-bold">33⅓ RPM</span>
          </div>
        </div>

        {/* Lower-Left Deep Cobalt Facade Concert Schedule Board (Bảng lịch diễn mặt tiền) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between px-[1.35cqw] py-[1.25cqw]"
          style={{
            left: '25.8%',
            top: '46.5%',
            width: '23.1%',
            height: '22.1%',
            color: '#F8FAFC',
          }}
        >
          <div className="flex items-center justify-between border-b pb-[0.45cqw]" style={{ borderColor: 'rgba(248, 250, 252, 0.22)' }}>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.56cqw', color: '#FF6B7D' }}>
              BẢNG LỊCH DIỄN MẶT TIỀN
            </span>
            <span className="font-shell-mono opacity-85" style={{ fontSize: '0.5cqw' }}>
              THÁNG 04 · {project.year}
            </span>
          </div>

          <div className="my-auto space-y-[0.5cqw] font-shell-mono" style={{ fontSize: '0.56cqw' }}>
            {[
              { date: '18.04', show: 'Đêm thu trực tiếp #14 · Nhà máy cũ', time: '20:00', highlight: true },
              { date: '19.04', show: 'Giới thiệu bản in 180g Vinyl', time: '19:30', highlight: false },
              { date: '20.04', show: 'Phiên nghe toàn tập 33 RPM', time: '17:00', highlight: false },
            ].map((row) => (
              <div
                key={row.date}
                className="flex items-center justify-between border-l-[2.5px] pl-[0.5cqw]"
                style={{ borderColor: row.highlight ? '#FF6B7D' : 'rgba(248, 250, 252, 0.3)' }}
              >
                <div className="flex items-center gap-[0.55cqw] min-w-0">
                  <span className="font-bold shrink-0" style={{ color: row.highlight ? '#FF6B7D' : '#F8FAFC' }}>
                    {row.date}
                  </span>
                  <span className="truncate opacity-90">{row.show}</span>
                </div>
                <span className="shrink-0 pl-[0.4cqw] opacity-80">{row.time}</span>
              </div>
            ))}
          </div>

          <div className="font-shell-mono flex items-center justify-between border-t pt-[0.45cqw]" style={{ borderColor: 'rgba(248, 250, 252, 0.22)', fontSize: '0.5cqw' }}>
            <span style={{ color: '#FF6B7D' }}>ĐẶT VÉ TẠI QUẦY</span>
            <span>500 BẢN GIỚI HẠN</span>
          </div>
        </div>

        {/* Right Brushed-Cobalt Framed A2 Silkscreen Gig Poster (Áp phích lụa A2) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex flex-col justify-between p-[1.55cqw]"
          style={{
            left: '57.3%',
            top: '24.6%',
            width: '22.3%',
            height: '44.6%',
            mixBlendMode: 'multiply',
            opacity: 0.93,
            color: '#0E2459',
          }}
        >
          <div className="grid h-full w-full grid-cols-4 grid-rows-6 border-[1.5px]" style={{ borderColor: '#0E2459' }}>
            <div className="flex items-center justify-center border-b border-r p-[0.45cqw]" style={{ borderColor: '#0E2459' }}>
              <ProjectLogo
                projectId={project.id}
                inkColor="#0E2459"
                accentColor="#C62840"
                surfaceColor="#F5F3EC"
                decorative
                className="h-[3.8cqw] w-[3.8cqw]"
              />
            </div>
            <div className="col-span-2 flex flex-col justify-center border-b border-r px-[0.65cqw]" style={{ borderColor: '#0E2459' }}>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.54cqw', color: '#C62840' }}>
                ÁP PHÍCH LỤA A2
              </span>
              <span className="font-shell-mono mt-[0.15cqw]" style={{ fontSize: '0.5cqw' }}>
                VA-014 · HÀ NỘI
              </span>
            </div>
            <div className="border-b" style={{ borderColor: '#0E2459', backgroundColor: '#C62840' }} />

            <div className="col-span-4 row-span-3 flex flex-col justify-center border-b px-[1.0cqw]" style={{ borderColor: '#0E2459' }}>
              <div
                className="font-bold leading-[1.08]"
                style={{
                  fontFamily: project.artisticFontFamily,
                  fontSize: '1.62cqw',
                }}
              >
                {project.collateralSpecs.posterHeadline}
              </div>
              <div className="mt-[0.55cqw] font-bold leading-none" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.25cqw', color: '#C62840' }}>
                {project.brandName}
              </div>
            </div>

            <div className="col-span-4 flex items-center justify-between border-b px-[0.8cqw] font-shell-mono" style={{ borderColor: '#0E2459', fontSize: '0.54cqw' }}>
              <span>180G VINYL · 33 RPM</span>
              <span className="font-bold" style={{ color: '#C62840' }}>IN LỤA 2 MÀU</span>
            </div>

            <div className="col-span-3 flex items-center gap-[0.3cqw] border-r px-[0.7cqw]" style={{ borderColor: '#0E2459' }}>
              {project.swatches.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="inline-block h-[0.85cqw] w-[1.45cqw] border"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: 'rgba(14, 36, 89, 0.3)',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-center font-shell-mono font-bold" style={{ fontSize: '0.56cqw' }}>
              {project.year}
            </div>
          </div>
        </div>
      </RealPhotoFrame>
    );
  }

  return (
    <RealPhotoFrame
      project={project}
      imagePath={REAL_MOCKUP_PHOTOS.signagePoster}
      imageAlt={`Ảnh thực tế biển hiệu kiến trúc gắn tường và khung áp phích triển lãm ${project.brandName}`}
      imageClassName={photoFilterClass}
    >
      {/* Left Brushed-Metal Wall Signboard (inside 4 corner standoffs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute flex flex-col justify-between px-[3.2cqw] py-[2.8cqw]"
        style={{
          left: '8.6%',
          top: '31.4%',
          width: '39.0%',
          height: '30.5%',
          mixBlendMode: 'multiply',
          opacity: 0.92,
        }}
      >
        <div className="font-shell-mono text-center" style={{ fontSize: '0.76cqw', color: colors.printAccent }}>
          {project.categoryLabel} · {project.year}
        </div>

        <div className="flex items-center justify-center gap-[1.8cqw]">
          <ProjectLogo
            projectId={project.id}
            inkColor={colors.printInk}
            accentColor={colors.printAccent}
            surfaceColor={colors.lightMaterialBase}
            decorative
            className="h-[8.2cqw] w-[8.2cqw] shrink-0"
          />
          <div className="min-w-0">
            <div
              className="font-bold leading-none"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                letterSpacing: project.artisticFontTracking,
                fontSize: '3.1cqw',
                color: colors.printInk,
              }}
            >
              {project.brandName}
            </div>
            <div className="mt-[0.6cqw] leading-snug" style={{ fontSize: '0.86cqw', color: colors.printInk, opacity: 0.85 }}>
              {project.collateralSpecs.staffRoleLabel}
            </div>
          </div>
        </div>

        <div
          className="font-shell-mono border-t pt-[0.7cqw] text-center"
          style={{
            fontSize: '0.76cqw',
            color: colors.printInk,
            borderColor: 'rgba(20, 21, 24, 0.2)',
          }}
        >
          {project.collateralSpecs.studioAddress}
        </div>
      </div>

      {/* Right Framed A2 Matte Exhibition Poster — distinct graphic layout per brand pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute flex flex-col justify-between p-[2.1cqw]"
        style={{
          left: '64.6%',
          top: '24.6%',
          width: '21.6%',
          height: '40.8%',
          mixBlendMode: 'multiply',
          opacity: 0.92,
          color: colors.printInk,
        }}
      >
        {pattern === 'swiss-grid' ? (
          <div className="grid h-full grid-cols-3 grid-rows-4 border" style={{ borderColor: colors.printInk }}>
            <div className="flex items-center justify-center border-b border-r p-[0.5cqw]" style={{ borderColor: colors.printInk }}>
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[3.8cqw] w-[3.8cqw]"
              />
            </div>
            <div className="col-span-2 flex items-center border-b px-[0.7cqw] font-shell-mono font-bold" style={{ borderColor: colors.printInk, fontSize: '0.72cqw' }}>
              VA-014 · A2
            </div>
            <div className="col-span-3 row-span-2 flex items-center border-b px-[0.8cqw]" style={{ borderColor: colors.printInk }}>
              <span className="font-bold leading-[1.08]" style={{ fontFamily: project.artisticFontFamily, fontSize: '1.75cqw' }}>
                {project.collateralSpecs.posterHeadline}
              </span>
            </div>
            <div className="border-r" style={{ borderColor: colors.printInk, backgroundColor: colors.printAccent }} />
            <div className="col-span-2 flex items-center justify-end px-[0.8cqw] font-shell-mono font-bold" style={{ fontSize: '0.74cqw' }}>
              {project.brandName}
            </div>
          </div>
        ) : pattern === 'apothecary-seal' ? (
          <div className="flex h-full flex-col items-center justify-between border p-[1.3cqw] text-center" style={{ borderColor: colors.printAccent }}>
            <span className="font-shell-mono" style={{ fontSize: '0.72cqw', color: colors.printAccent }}>
              ĐÀ LẠT · A2
            </span>
            <ProjectLogo
              projectId={project.id}
              inkColor={colors.printInk}
              accentColor={colors.printAccent}
              surfaceColor={colors.lightMaterialBase}
              decorative
              className="h-[5.4cqw] w-[5.4cqw]"
            />
            <div
              className="font-bold leading-[1.12]"
              style={{ fontFamily: project.artisticFontFamily, fontStyle: 'italic', fontSize: '1.75cqw' }}
            >
              {project.collateralSpecs.posterHeadline}
            </div>
            <span className="font-shell-mono font-bold" style={{ fontSize: '0.74cqw' }}>
              {project.brandName}
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between">
              <ProjectLogo
                projectId={project.id}
                inkColor={colors.printInk}
                accentColor={colors.printAccent}
                surfaceColor={colors.lightMaterialBase}
                decorative
                className="h-[4.8cqw] w-[4.8cqw]"
              />
              <span className="font-shell-mono" style={{ fontSize: '0.76cqw', color: colors.printAccent }}>
                A2 · {project.year}
              </span>
            </div>

            <div
              className="font-bold leading-[1.12]"
              style={{
                fontFamily: project.artisticFontFamily,
                fontStyle: project.artisticFontItalic ? 'italic' : 'normal',
                fontSize: '1.85cqw',
              }}
            >
              {project.collateralSpecs.posterHeadline}
            </div>

            <div className="flex items-center justify-between border-t pt-[0.8cqw]" style={{ borderColor: 'rgba(20, 21, 24, 0.2)' }}>
              <div className="flex items-center gap-[0.35cqw]">
                {project.swatches.map((swatch) => (
                  <span
                    key={swatch.hex}
                    className="inline-block h-[1cqw] w-[1.8cqw] border"
                    style={{
                      backgroundColor: swatch.hex,
                      borderColor: 'rgba(20, 21, 24, 0.28)',
                    }}
                  />
                ))}
              </div>
              <span className="font-shell-mono font-bold" style={{ fontSize: '0.76cqw' }}>
                {project.brandName}
              </span>
            </div>
          </>
        )}
      </div>
    </RealPhotoFrame>
  );
}
