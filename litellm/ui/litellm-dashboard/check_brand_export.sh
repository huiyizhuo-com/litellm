#!/bin/bash
set -eu

root=${1:?Specify the dashboard export directory}
for file in index.html login/index.html suppliers/index.html providers/apply/index.html favicon.ico \
    assets/logos/huiyizhuo.svg assets/logos/huiyizhuo-monogram.svg; do
    if [ ! -s "$root/$file" ]; then
        echo "Missing dashboard export: $root/$file" >&2
        exit 1
    fi
done
test -d "$root/_next/static"
for logo in huiyizhuo.svg huiyizhuo-monogram.svg; do
    cmp "public/assets/logos/$logo" "$root/assets/logos/$logo"
done
