FROM node:22-alpine AS student-assets
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY homework ./homework
COPY slides ./slides
COPY homework-server/live-deck-steps.json ./homework-server/
COPY notebook ./notebook
COPY scripts/brochure-src ./scripts/brochure-src
COPY scripts/build-client-libs.mjs scripts/slide-templates.mjs scripts/slide-components.mjs scripts/build-slides.mjs scripts/interactive-decks.mjs scripts/slide-bridge.mjs scripts/econ-abbr-snippet.mjs scripts/scope-homework.mjs scripts/build-brochure.mjs ./scripts/
COPY teacher ./teacher
COPY assets ./assets
COPY demo ./demo
COPY companion.js companion.css apps.js hub.js artwork.css hub.css premium.css mobile.css courses.css floating.css motion.js portal-nav.js ./
COPY scripts/bundle-homework.mjs scripts/stamp-workspace-modules.mjs scripts/minify-public-assets.mjs ./scripts/
RUN npm run build
RUN node scripts/stamp-workspace-modules.mjs && node scripts/bundle-homework.mjs && node scripts/minify-public-assets.mjs

FROM node:22-alpine AS campus-assets
WORKDIR /game
COPY campus/package*.json ./
RUN npm ci --no-audit --no-fund
COPY campus/src ./src
COPY campus/legacy ./legacy
COPY campus/THREE-LICENSE.txt ./
COPY campus/scripts/build.cjs ./scripts/build.cjs
RUN npm run web

FROM node:22-alpine
WORKDIR /app
RUN apk add --no-cache python3 poppler-utils tesseract-ocr tesseract-ocr-data-eng tesseract-ocr-data-chi_sim
ENV NODE_ENV=production
ENV PORTAL_BENTO_ENABLED=1
ENV STUDENT_CORRECTION_SUBMISSIONS_PAUSED=0
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY --from=student-assets --chown=node:node /build/assets ./assets
COPY --from=student-assets --chown=node:node /build/demo ./demo
COPY --from=student-assets --chown=node:node /build/brochure ./brochure
COPY --from=student-assets --chown=node:node /build/homework ./homework
COPY --from=student-assets --chown=node:node /build/.workspace-client ./.workspace-client
COPY --chown=node:node scripts/school-gpa ./scripts/school-gpa
COPY --chown=node:node scripts/check-curriculum.mjs ./scripts/check-curriculum.mjs
COPY --chown=node:node homework-server ./homework-server
COPY --chown=node:node tests/subject-compatibility.test.mjs ./tests/subject-compatibility.test.mjs
COPY --chown=node:node tests/tutor-materials.test.mjs ./tests/tutor-materials.test.mjs
RUN node scripts/check-curriculum.mjs && TEST_TUTOR_OCR=1 node --test tests/subject-compatibility.test.mjs tests/tutor-materials.test.mjs
COPY --chown=node:node auth ./auth
COPY --from=student-assets --chown=node:node /build/teacher ./teacher
COPY --chown=node:node scripts/stamp-workspace-styles.mjs ./scripts/stamp-workspace-styles.mjs
RUN node scripts/stamp-workspace-styles.mjs
COPY scripts/pack-workspace-styles.mjs scripts/preload-homework.mjs ./scripts/
RUN node scripts/pack-workspace-styles.mjs && node --experimental-vm-modules scripts/preload-homework.mjs
COPY --from=campus-assets --chown=node:node /game/dist ./campus/dist
COPY --chown=node:node campus/server ./campus/server
COPY --chown=node:node campus/src/game ./campus/src/game
COPY --chown=node:node campus/package.json ./campus/
COPY --chown=node:node teacher-server.mjs ./
COPY --from=student-assets --chown=node:node /build/companion.js /build/companion.css /build/apps.js /build/hub.js /build/artwork.css /build/hub.css /build/premium.css /build/mobile.css /build/courses.css /build/floating.css /build/motion.js /build/portal-nav.js ./
COPY --chown=node:node index.html desk.html server.mjs legacy-server.mjs unified-server.mjs gateway.mjs package.json ./
COPY --chown=node:node 使用说明.txt ./
USER node
EXPOSE 8080
CMD ["node", "server.mjs"]
