#!/bin/bash
# ==============================================================================
# BEDAHSOAL - Multi-Exam CBT Platform - Smart Deployment Script
# Karakteristik: "Hanya Build Saat Dibutuhkan" (Zero-Waste Rebuild)
# ==============================================================================

set -euo pipefail

# Warna terminal
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
MAGENTA='\033[0;35m'
BOLD='\033[1m'
NC='\033[0m' # No Color

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

# Muat variabel dari .env jika ada agar konfigurasi port dan environment selaras
if [ -f .env ]; then
    set -a
    # shellcheck disable=SC1091
    source .env 2>/dev/null || true
    set +a
fi

echo -e "${CYAN}========================================================================${NC}"
echo -e "${CYAN}  ____  _____ ____    _    _   _   ____   ___    _    _     ${NC}"
echo -e "${CYAN} | __ )| ____|  _ \  / \  | | | | / ___| / _ \  / \  | |    ${NC}"
echo -e "${CYAN} |  _ \|  _| | | | |/ _ \ | |_| | \___ \| | | |/ _ \ | |    ${NC}"
echo -e "${CYAN} | |_) | |___| |_| / ___ \|  _  |  ___) | |_| / ___ \| |___ ${NC}"
echo -e "${CYAN} |____/|_____|____/_/   \_\_| |_| |____/ \___/_/   \_\_____|${NC}"
echo -e "${CYAN}                                                         ${NC}"
echo -e "${BOLD}${CYAN}🎯 BEDAHSOAL CBT PLATFORM - SMART DEPLOYMENT${NC}"
echo -e "${CYAN}   Zero-Waste Rebuild, Safe Git Sync & Prisma Schema Sync${NC}"
echo -e "${CYAN}========================================================================${NC}"

# ------------------------------------------------------------------------------
# 0. Evaluasi Argumen CLI
# ------------------------------------------------------------------------------
CHECK_ONLY=false
FORCE_MODE="AUTO" # AUTO | TOTAL
NO_CACHE=false
NO_GIT=false
FORCE_GIT_SYNC=false
FORCE_DB_PUSH=false
SKIP_DB_PUSH=false
RUN_SEED=false

print_help() {
    echo -e "${BOLD}Penggunaan:${NC} ./deploy.sh [OPSI]"
    echo ""
    echo -e "${BOLD}Opsi:${NC}"
    echo -e "  ${GREEN}(tanpa opsi)${NC}                  Auto-detect cerdas: sync git aman, auto prisma db push saat"
    echo -e "                                schema berubah, dan Zero-Waste Docker build."
    echo -e "  ${YELLOW}--check, -c, --status${NC}         Mode cek (dry-run): analisa perubahan tanpa build/deploy."
    echo -e "  ${YELLOW}--total, --full, -t, --build${NC}  Paksa BUILD TOTAL (rebuild Docker multi-stage image)."
    echo -e "  ${YELLOW}--no-cache${NC}                    Gunakan --no-cache saat Docker build."
    echo -e "  ${YELLOW}--db-push${NC}                     Paksa sinkronisasi Prisma schema (prisma db push)."
    echo -e "  ${YELLOW}--seed${NC}                        Jalankan seeding bank soal (prisma db seed) setelah db push."
    echo -e "  ${YELLOW}--skip-db${NC}                     Lewati prisma db push otomatis."
    echo -e "  ${YELLOW}--no-git${NC}                      Lewati git fetch/pull otomatis."
    echo -e "  ${YELLOW}--force-sync${NC}                  Izinkan git reset --hard origin/<branch> walau ada edit lokal."
    echo -e "  ${YELLOW}--help, -h${NC}                    Tampilkan panduan bantuan ini."
    exit 0
}

while [[ $# -gt 0 ]]; do
    case "$1" in
        --help|-h)
            print_help
            ;;
        --check|-c|--status)
            CHECK_ONLY=true
            shift
            ;;
        --total|--full|-t|--build|-b|rebuild)
            FORCE_MODE="TOTAL"
            shift
            ;;
        --no-cache)
            NO_CACHE=true
            FORCE_MODE="TOTAL"
            shift
            ;;
        --db-push)
            FORCE_DB_PUSH=true
            shift
            ;;
        --seed)
            RUN_SEED=true
            shift
            ;;
        --skip-db)
            SKIP_DB_PUSH=true
            shift
            ;;
        --no-git)
            NO_GIT=true
            shift
            ;;
        --force-sync)
            FORCE_GIT_SYNC=true
            shift
            ;;
        *)
            echo -e "${YELLOW}⚠️  Argumen tidak dikenal: $1. Melanjutkan dengan mode auto-detect.${NC}"
            shift
            ;;
    esac
done

# ------------------------------------------------------------------------------
# 1. Deteksi Command Docker Compose
# ------------------------------------------------------------------------------
DOCKER_COMPOSE=""
if command -v docker >/dev/null 2>&1 && docker compose version >/dev/null 2>&1; then
    DOCKER_COMPOSE="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
    DOCKER_COMPOSE="docker-compose"
fi

if [ "$CHECK_ONLY" = false ]; then
    if [ -z "$DOCKER_COMPOSE" ]; then
        echo -e "${RED}❌ Docker Compose tidak ditemukan di sistem! Silakan install docker compose.${NC}"
        exit 1
    fi
    echo -e "${BLUE}ℹ️  Menggunakan binary:${NC} $DOCKER_COMPOSE"
elif [ -n "$DOCKER_COMPOSE" ]; then
    echo -e "${BLUE}ℹ️  Terdeteksi binary:${NC} $DOCKER_COMPOSE"
fi

# ------------------------------------------------------------------------------
# 2. Update Aman dari Git (jika berada di git repository dan bukan mode check)
# ------------------------------------------------------------------------------
if [ -d ".git" ] && [ "$CHECK_ONLY" = false ] && [ "$NO_GIT" = false ]; then
    CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "main")
    echo -e "\n${BLUE}🔄 Memeriksa pembaruan dari repository Git (origin/${CURRENT_BRANCH})...${NC}"
    if git remote get-url origin >/dev/null 2>&1; then
        git fetch origin "$CURRENT_BRANCH" --quiet || true
        LOCAL_HASH=$(git rev-parse HEAD 2>/dev/null || echo "")
        REMOTE_HASH=$(git rev-parse "origin/$CURRENT_BRANCH" 2>/dev/null || echo "")

        if [ -n "$REMOTE_HASH" ] && [ "$LOCAL_HASH" != "$REMOTE_HASH" ]; then
            DIRTY_TRACKED=$(git status --porcelain --untracked-files=no 2>/dev/null || echo "")
            if [ -n "$DIRTY_TRACKED" ] && [ "$FORCE_GIT_SYNC" = false ]; then
                echo -e "${RED}❌ Terdeteksi perubahan lokal yang belum di-commit!${NC}"
                echo -e "${YELLOW}   Demi keamanan, deploy dibatalkan agar pekerjaan lokal tidak terhapus.${NC}"
                echo -e "${YELLOW}   Commit/stash dulu, atau jalankan ulang dengan --no-git / --force-sync.${NC}"
                exit 1
            fi

            if [ "$FORCE_GIT_SYNC" = true ]; then
                echo -e "${YELLOW}📥 Sinkronisasi paksa (--force-sync) ke origin/${CURRENT_BRANCH}...${NC}"
                git merge --abort 2>/dev/null || true
                git rebase --abort 2>/dev/null || true
                git reset --hard "origin/$CURRENT_BRANCH"
            else
                echo -e "${YELLOW}📥 Menarik commit terbaru (fast-forward) dari origin/${CURRENT_BRANCH}...${NC}"
                if ! git pull --ff-only origin "$CURRENT_BRANCH"; then
                    echo -e "${RED}❌ Fast-forward pull gagal (branch lokal diverged dari origin/${CURRENT_BRANCH}).${NC}"
                    echo -e "${YELLOW}   Gunakan --force-sync di server produksi jika ingin menyelaraskan persis dengan remote.${NC}"
                    exit 1
                fi
            fi
            echo -e "${GREEN}✓ Sinkronisasi Git selesai (${REMOTE_HASH:0:7}).${NC}"
        else
            echo -e "${GREEN}✓ Kode lokal sudah up-to-date dengan remote.${NC}"
        fi
    else
        echo -e "${CYAN}ℹ️  Remote git 'origin' belum terkonfigurasi. Melewati git sync.${NC}"
    fi
fi

# ------------------------------------------------------------------------------
# 3. Logika Analisis Perubahan: Content-Accurate Component Hash Calculation
# ------------------------------------------------------------------------------
hash_string() {
    if command -v shasum >/dev/null 2>&1; then
        shasum 2>/dev/null | awk '{print $1}'
    elif command -v sha1sum >/dev/null 2>&1; then
        sha1sum 2>/dev/null | awk '{print $1}'
    elif command -v md5sum >/dev/null 2>&1; then
        md5sum 2>/dev/null | awk '{print $1}'
    else
        cksum 2>/dev/null | awk '{print $1}'
    fi
}

calc_component_hash() {
    local paths=("$@")
    if command -v git >/dev/null 2>&1 && [ -d ".git" ]; then
        local tree_hashes=""
        for p in "${paths[@]}"; do
            if [ -e "$p" ]; then
                local clean_p="${p%/}"
                local h
                h=$(git rev-parse "HEAD:$clean_p" 2>/dev/null || echo "untracked")
                tree_hashes="${tree_hashes}:${p}=${h}"
            fi
        done
        # Sertakan diff isi file tracked & hash isi file untracked agar perubahan berulang tetap terdeteksi
        local tracked_diff
        tracked_diff=$(git diff HEAD -- "${paths[@]}" 2>/dev/null | hash_string)
        local untracked_hash=""
        local untracked_files
        untracked_files=$(git ls-files --others --exclude-standard -- "${paths[@]}" 2>/dev/null | sort || echo "")
        if [ -n "$untracked_files" ]; then
            untracked_hash=$(echo "$untracked_files" | while IFS= read -r uf; do
                if [ -f "$uf" ]; then
                    echo "${uf}:$(hash_string < "$uf")"
                fi
            done | hash_string)
        fi
        echo "${tree_hashes}|diff=${tracked_diff}|untracked=${untracked_hash}" | hash_string
    else
        find "${paths[@]}" -type f 2>/dev/null | sort | while IFS= read -r f; do
            echo "${f}:$(hash_string < "$f")"
        done | hash_string
    fi
}

# Daftar path pembentuk komponen
DEPS_PATHS=(
    "Dockerfile"
    "docker-compose.yml"
    ".dockerignore"
    "package.json"
    "package-lock.json"
    "prisma/schema.prisma"
)

APP_PATHS=(
    "src/"
    "public/"
    "next.config.ts"
    "tsconfig.json"
)

SCHEMA_PATHS=(
    "prisma/schema.prisma"
)

SEED_PATHS=(
    "prisma/seed.ts"
    "prisma/seed-packages.ts"
    "prisma/seeds/"
    "data/bank_soal/"
)

STATE_FILE=".last_docker_build_state"
LEGACY_HASH_FILE=".last_docker_build_hash"

LAST_DEPS_HASH=""
LAST_APP_HASH=""
LAST_SCHEMA_HASH=""
LAST_SEED_HASH=""
LAST_COMPOSITE_HASH=""

if [ -f "$STATE_FILE" ]; then
    LAST_DEPS_HASH=$(grep "^LAST_DEPS_HASH=" "$STATE_FILE" 2>/dev/null | cut -d'=' -f2- || echo "")
    LAST_APP_HASH=$(grep "^LAST_APP_HASH=" "$STATE_FILE" 2>/dev/null | cut -d'=' -f2- || echo "")
    LAST_SCHEMA_HASH=$(grep "^LAST_SCHEMA_HASH=" "$STATE_FILE" 2>/dev/null | cut -d'=' -f2- || echo "")
    LAST_SEED_HASH=$(grep "^LAST_SEED_HASH=" "$STATE_FILE" 2>/dev/null | cut -d'=' -f2- || echo "")
    LAST_COMPOSITE_HASH=$(grep "^LAST_COMPOSITE_HASH=" "$STATE_FILE" 2>/dev/null | cut -d'=' -f2- || echo "")
elif [ -f "$LEGACY_HASH_FILE" ]; then
    LAST_COMPOSITE_HASH=$(cat "$LEGACY_HASH_FILE" 2>/dev/null || echo "")
fi

# Hitung hash terkini
CUR_DEPS_HASH=$(calc_component_hash "${DEPS_PATHS[@]}")
CUR_APP_HASH=$(calc_component_hash "${APP_PATHS[@]}")
CUR_SCHEMA_HASH=$(calc_component_hash "${SCHEMA_PATHS[@]}")
CUR_SEED_HASH=$(calc_component_hash "${SEED_PATHS[@]}")
CUR_COMPOSITE_HASH=$(echo "${CUR_DEPS_HASH}:${CUR_APP_HASH}" | hash_string)

# Cek keberadaan Image Docker di lokal
IMAGE_EXISTS=false
if command -v docker >/dev/null 2>&1; then
    if docker image inspect bedahsoal-cbt:latest >/dev/null 2>&1; then
        IMAGE_EXISTS=true
    fi
elif [ -n "$DOCKER_COMPOSE" ]; then
    if $DOCKER_COMPOSE images -q cbt-app 2>/dev/null | grep -q . ; then
        IMAGE_EXISTS=true
    fi
fi

# Evaluasi status perubahan per komponen
DEPS_CHANGED=false
APP_CHANGED=false
SCHEMA_CHANGED=false
SEED_CHANGED=false

if [ -z "$LAST_DEPS_HASH" ] || [ "$CUR_DEPS_HASH" != "$LAST_DEPS_HASH" ]; then
    DEPS_CHANGED=true
fi

if [ -z "$LAST_APP_HASH" ] || [ "$CUR_APP_HASH" != "$LAST_APP_HASH" ]; then
    APP_CHANGED=true
fi

if [ -z "$LAST_SCHEMA_HASH" ] || [ "$CUR_SCHEMA_HASH" != "$LAST_SCHEMA_HASH" ]; then
    SCHEMA_CHANGED=true
fi

if [ -z "$LAST_SEED_HASH" ] || [ "$CUR_SEED_HASH" != "$LAST_SEED_HASH" ]; then
    SEED_CHANGED=true
fi

# Jika hanya ada legacy composite hash file
if [ -n "$LAST_COMPOSITE_HASH" ] && [ -z "$LAST_DEPS_HASH" ]; then
    if [ "$CUR_COMPOSITE_HASH" = "$LAST_COMPOSITE_HASH" ]; then
        DEPS_CHANGED=false
        APP_CHANGED=false
    else
        DEPS_CHANGED=true
        APP_CHANGED=true
    fi
fi

# ------------------------------------------------------------------------------
# 4. Matriks Keputusan Build & Database Sync
# ------------------------------------------------------------------------------
DECIDED_BUILD="NONE" # NONE | TOTAL
BUILD_REASON=""

if [ "$FORCE_MODE" = "TOTAL" ]; then
    DECIDED_BUILD="TOTAL"
    BUILD_REASON="Permintaan eksplisit pengguna (--total / --full / --build / --no-cache)"
else
    if [ "$IMAGE_EXISTS" = false ]; then
        DECIDED_BUILD="TOTAL"
        BUILD_REASON="Image Docker (bedahsoal-cbt:latest) belum tersedia di host"
    elif [ ! -f "$STATE_FILE" ] && [ ! -f "$LEGACY_HASH_FILE" ]; then
        DECIDED_BUILD="TOTAL"
        BUILD_REASON="Belum ada riwayat build sebelumnya (.last_docker_build_state)"
    elif [ "$DEPS_CHANGED" = true ] && [ "$APP_CHANGED" = true ]; then
        DECIDED_BUILD="TOTAL"
        BUILD_REASON="Terdeteksi perubahan dependensi core dan kode aplikasi"
    elif [ "$DEPS_CHANGED" = true ]; then
        DECIDED_BUILD="TOTAL"
        BUILD_REASON="Terdeteksi perubahan dependensi core (Dockerfile, docker-compose.yml, package.json, prisma)"
    elif [ "$APP_CHANGED" = true ]; then
        DECIDED_BUILD="TOTAL"
        BUILD_REASON="Terdeteksi perubahan kode aplikasi (src/, public/, configs)"
    else
        DECIDED_BUILD="NONE"
        BUILD_REASON="Semua kode sumber dan dependensi up-to-date dan image Docker sudah siap"
    fi
fi

NEED_DB_PUSH=false
if [ "$SKIP_DB_PUSH" = false ]; then
    if [ "$FORCE_DB_PUSH" = true ] || [ "$SCHEMA_CHANGED" = true ]; then
        NEED_DB_PUSH=true
    fi
fi

# ------------------------------------------------------------------------------
# 5. Dashboard Visualisasi Hasil Deteksi
# ------------------------------------------------------------------------------
echo -e "\n${BOLD}${CYAN}========================================================================${NC}"
echo -e "${BOLD}${CYAN}🔍 ANALISIS PERUBAHAN & DETEKSI KEBUTUHAN BUILD${NC}"
echo -e "${BOLD}${CYAN}========================================================================${NC}"

if [ "$DEPS_CHANGED" = true ]; then
    echo -e "  • ${YELLOW}[! BERUBAH]${NC}   ${BOLD}Dependensi Core${NC}  (Dockerfile, docker-compose.yml, package.json, prisma)"
else
    echo -e "  • ${GREEN}[✓ UP-TO-DATE]${NC} ${BOLD}Dependensi Core${NC}  (Dockerfile, docker-compose.yml, package.json, prisma)"
fi

if [ "$APP_CHANGED" = true ]; then
    echo -e "  • ${YELLOW}[! BERUBAH]${NC}   ${BOLD}Kode Aplikasi${NC}    (src/, public/, next.config.ts, tsconfig.json)"
else
    echo -e "  • ${GREEN}[✓ UP-TO-DATE]${NC} ${BOLD}Kode Aplikasi${NC}    (src/, public/, next.config.ts, tsconfig.json)"
fi

if [ "$SCHEMA_CHANGED" = true ]; then
    echo -e "  • ${YELLOW}[! BERUBAH]${NC}   ${BOLD}Prisma Schema${NC}    (prisma/schema.prisma -> akan menjalankan db push)"
else
    echo -e "  • ${GREEN}[✓ UP-TO-DATE]${NC} ${BOLD}Prisma Schema${NC}    (prisma/schema.prisma)"
fi

if [ "$SEED_CHANGED" = true ]; then
    echo -e "  • ${YELLOW}[! BERUBAH]${NC}   ${BOLD}Bank Soal Seeds${NC}  (prisma/seeds/ -> jalankan dengan --seed jika perlu update soal)"
else
    echo -e "  • ${GREEN}[✓ UP-TO-DATE]${NC} ${BOLD}Bank Soal Seeds${NC}  (prisma/seeds/)"
fi

if [ "$IMAGE_EXISTS" = true ]; then
    echo -e "  • ${GREEN}[✓ DITEMUKAN]${NC}  ${BOLD}Docker Image${NC}     (bedahsoal-cbt:latest tersedia di host)"
else
    echo -e "  • ${YELLOW}[! TIDAK ADA]${NC}  ${BOLD}Docker Image${NC}     (bedahsoal-cbt:latest belum dibuild di host)"
fi

echo -e "${CYAN}------------------------------------------------------------------------${NC}"
case "$DECIDED_BUILD" in
    TOTAL)
        echo -e "  🎯 ${BOLD}KEPUTUSAN BUILD:${NC} ${MAGENTA}${BOLD}[BUILD TOTAL / FULL REBUILD]${NC}"
        echo -e "  💡 ${BOLD}Alasan         :${NC} ${BUILD_REASON}"
        ;;
    NONE)
        echo -e "  🎯 ${BOLD}KEPUTUSAN BUILD:${NC} ${GREEN}${BOLD}[SKIP BUILD / ZERO-WASTE]${NC}"
        echo -e "  💡 ${BOLD}Alasan         :${NC} ${BUILD_REASON}"
        ;;
esac
echo -e "  🗄️  ${BOLD}PRISMA DB PUSH :${NC} $([ "$NEED_DB_PUSH" = true ] && echo -e "${YELLOW}YA${NC}" || echo -e "${GREEN}SKIP${NC}")"
echo -e "  🌱 ${BOLD}PRISMA DB SEED :${NC} $([ "$RUN_SEED" = true ] && echo -e "${YELLOW}YA (--seed)${NC}" || echo -e "${CYAN}SKIP (gunakan --seed untuk seeding)${NC}")"
echo -e "${BOLD}${CYAN}========================================================================${NC}"

if [ "$CHECK_ONLY" = true ]; then
    echo -e "\n${GREEN}✓ Mode cek (--check) selesai. Tidak ada proses build atau deploy yang dieksekusi.${NC}"
    exit 0
fi

# ------------------------------------------------------------------------------
# 6. Sinkronisasi Database (Prisma DB Push & Optional Seed)
# ------------------------------------------------------------------------------
run_prisma_db_push() {
    echo -e "\n${BLUE}🗄️  Menjalankan sinkronisasi schema database (prisma db push)...${NC}"
    if [ -x "./node_modules/.bin/prisma" ]; then
        ./node_modules/.bin/prisma db push --skip-generate
    elif command -v npx >/dev/null 2>&1; then
        npx --yes prisma@6.19.3 db push --skip-generate
    else
        echo -e "${CYAN}ℹ️  Node/npx tidak tersedia di host. Menjalankan prisma db push via container sementara...${NC}"
        local env_args=()
        [ -f .env ] && env_args+=(--env-file .env)
        docker run --rm --network host "${env_args[@]}" -v "$DIR:/app" -w /app node:22-alpine \
            sh -c "npx --yes prisma@6.19.3 db push --skip-generate"
    fi
    echo -e "${GREEN}✓ Sinkronisasi Prisma schema selesai.${NC}"
}

run_prisma_seed() {
    echo -e "\n${BLUE}🌱 Menjalankan seeding bank soal (prisma db seed)...${NC}"
    if [ -x "./node_modules/.bin/tsx" ] && [ -d "./node_modules/csv-parse" ]; then
        ./node_modules/.bin/tsx prisma/seed.ts
    elif command -v npx >/dev/null 2>&1 && [ -d "./node_modules/csv-parse" ]; then
        npx prisma db seed
    else
        echo -e "${CYAN}ℹ️  Node/devDependencies lengkap tidak tersedia di host. Menjalankan seeding via container terisolasi...${NC}"
        local env_args=()
        [ -f .env ] && env_args+=(--env-file .env)
        docker run --rm --network host "${env_args[@]}" -e NODE_ENV=development \
            -v "$DIR:/app" -v /app/node_modules -w /app node:22-alpine \
            sh -c "npm ci --include=dev --legacy-peer-deps --ignore-scripts && npm rebuild @prisma/engines prisma @prisma/client && npx prisma generate && ./node_modules/.bin/tsx prisma/seed.ts"
    fi
    echo -e "${GREEN}✓ Seeding bank soal selesai.${NC}"
}

if [ "$NEED_DB_PUSH" = true ]; then
    run_prisma_db_push
fi

if [ "$RUN_SEED" = true ]; then
    run_prisma_seed
fi

# ------------------------------------------------------------------------------
# 7. Fungsi Menyimpan State Build Sukses (hanya setelah Healthcheck 200 OK)
# ------------------------------------------------------------------------------
save_build_state() {
    local b_type="$1"
    local timestamp
    timestamp=$(date "+%Y-%m-%dT%H:%M:%S%z" 2>/dev/null || date)
    local saved_seed_hash="${LAST_SEED_HASH}"
    if [ "$RUN_SEED" = true ]; then
        saved_seed_hash="${CUR_SEED_HASH}"
    fi
    cat <<EOF > "$STATE_FILE"
LAST_BUILD_TIMESTAMP=${timestamp}
LAST_BUILD_TYPE=${b_type}
LAST_DEPS_HASH=${CUR_DEPS_HASH}
LAST_APP_HASH=${CUR_APP_HASH}
LAST_SCHEMA_HASH=${CUR_SCHEMA_HASH}
LAST_SEED_HASH=${saved_seed_hash}
LAST_COMPOSITE_HASH=${CUR_COMPOSITE_HASH}
EOF
    echo "$CUR_COMPOSITE_HASH" > "$LEGACY_HASH_FILE"
}

# ------------------------------------------------------------------------------
# 8. Eksekusi Build Sesuai Keputusan
# ------------------------------------------------------------------------------
export DOCKER_BUILDKIT=1
export COMPOSE_DOCKER_CLI_BUILD=1

case "$DECIDED_BUILD" in
    TOTAL)
        echo -e "\n${MAGENTA}🔨 [MENJALANKAN BUILD DOCKER]${NC} Membangun image multi-stage cbt-app..."
        if [ "$NO_CACHE" = true ]; then
            $DOCKER_COMPOSE build --no-cache cbt-app
        else
            $DOCKER_COMPOSE build cbt-app
        fi
        echo -e "${GREEN}✓ Build Docker cbt-app berhasil diselesaikan.${NC}"
        ;;
    NONE)
        echo -e "\n${GREEN}⚡ [SKIP BUILD / ZERO-WASTE] Menggunakan image Docker yang sudah ada.${NC}"
        ;;
esac

# ------------------------------------------------------------------------------
# 9. Jalankan Container di Background
# ------------------------------------------------------------------------------
echo -e "\n${BLUE}🚀 Menjalankan container layanan cbt-app di latar belakang...${NC}"
$DOCKER_COMPOSE up -d cbt-app

# ------------------------------------------------------------------------------
# 10. Verifikasi Healthcheck Endpoint
# ------------------------------------------------------------------------------
HOST_PORT="${APP_PORT:-3000}"
MAX_RETRIES=25
COUNT=0
HEALTHY=false

echo -e "\n${BLUE}⏳ Menunggu kesiapan server (Healthcheck http://localhost:${HOST_PORT}/api/health)...${NC}"
while [ $COUNT -lt $MAX_RETRIES ]; do
    sleep 2
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:${HOST_PORT}/api/health" 2>/dev/null || true)
    if [ -z "$HTTP_CODE" ]; then
        HTTP_CODE="000"
    fi

    if [ "$HTTP_CODE" = "200" ]; then
        HEALTHY=true
        break
    fi
    COUNT=$((COUNT + 1))
    echo -n "."
done
echo ""

if [ "$HEALTHY" = true ]; then
    save_build_state "$DECIDED_BUILD"
    echo -e "${GREEN}========================================================================${NC}"
    echo -e "${GREEN}🎉 DEPLOYMENT BERHASIL & CBT PLATFORM AKTIF BERJALAN!${NC}"
    echo -e "${GREEN}========================================================================${NC}"
    echo -e "${CYAN}🌐 Web Portal & Ujian :${NC} http://localhost:${HOST_PORT}"
    echo -e "${CYAN}🩺 Healthcheck API     :${NC} http://localhost:${HOST_PORT}/api/health"
    echo -e "${CYAN}📊 Status Container    :${NC} ${GREEN}Running (Healthy)${NC}"
    echo -e "${CYAN}⚡ Deployment Mode     :${NC} ${DECIDED_BUILD}"
    echo -e "${CYAN}========================================================================${NC}"
else
    echo -e "${RED}⚠️  Peringatan: Server belum merespon 200 OK pada http://localhost:${HOST_PORT}/api/health.${NC}"
    echo -e "${YELLOW}📋 Status Container:${NC}"
    $DOCKER_COMPOSE ps
    echo -e "\n${YELLOW}📋 30 Baris Log Container Terakhir:${NC}"
    $DOCKER_COMPOSE logs --tail 30 cbt-app
    echo -e "\n${YELLOW}💡 Untuk memantau log berkelanjutan, jalankan:${NC}"
    echo -e "   $DOCKER_COMPOSE logs -f cbt-app"
    exit 1
fi
