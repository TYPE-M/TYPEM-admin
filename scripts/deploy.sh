#!/usr/bin/env bash
# VM에서 실행하는 배포 스크립트. 배포 워크플로우가 ~/typem-admin에 올리고 실행한다.
#
#   deploy.sh <이미지> <GHCR 사용자>   (GHCR 토큰은 표준 입력으로 받는다)
#
# 새 이미지가 정상으로 켜지지 않으면 직전 이미지로 되돌리고 1로 끝난다.
set -Eeuo pipefail
umask 077
cd "$(dirname "${BASH_SOURCE[0]}")"

image=${1:?이미지를 입력해 주세요}
user=${2:?GHCR 사용자를 입력해 주세요}
token=$(cat)

log() { echo "[deploy] $*"; }
compose() { IMAGE=$1 docker compose -f docker-compose.prod.yml "${@:2}"; }
start() { compose "$1" up -d --wait --wait-timeout 90; }

# SSH가 끊겨 다시 실행되어도 배포가 겹치지 않게 한다.
exec 9>.lock
flock -w 300 9 || { log "다른 배포가 끝나지 않았습니다."; exit 1; }

# 로그인 정보가 VM에 남지 않도록 임시 폴더를 쓰고 지운다.
config=$(mktemp -d)
trap 'rm -rf "$config"' EXIT
printf '%s' "$token" | DOCKER_CONFIG=$config docker login ghcr.io -u "$user" --password-stdin >/dev/null 2>&1
DOCKER_CONFIG=$config docker pull --quiet "$image"

previous=$(cat current 2>/dev/null || true)
if start "$image"; then
    echo "$image" >current
    # 지금 이미지와 직전 이미지만 남긴다.
    docker image ls --format '{{.Repository}}:{{.Tag}}' "${image%:*}" |
        grep -vxF -e "$image" -e "${previous:-$image}" |
        xargs -r docker image rm >/dev/null 2>&1 || true
    log "배포를 마쳤습니다."
    exit 0
fi

compose "$image" logs --no-color --tail 200 >failed.log 2>&1 || true
log "배포에 실패했습니다. 로그는 VM의 ~/typem-admin/failed.log에 있습니다."
if [[ -n $previous ]]; then
    if start "$previous"; then log "이전 이미지로 되돌렸습니다."; else log "되돌리기도 실패했습니다."; fi
else
    compose "$image" stop || true
fi
exit 1
