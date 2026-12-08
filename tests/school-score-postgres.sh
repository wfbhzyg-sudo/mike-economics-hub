#!/bin/sh
set -eu
umask 077
bin=${PG_BINDIR:-$(pg_config --bindir)}
d=$(mktemp -d /tmp/gpa-smoke.XXXXXXXX)
"$bin/initdb" -D "$d/db" -A trust -U gradefixture >/dev/null
"$bin/pg_ctl" -D "$d/db" -o "-k $d -c listen_addresses='' -p 35418" -l "$d/server.log" start >/dev/null
trap '"$bin/pg_ctl" -D "$d/db" -m fast stop >/dev/null; rm -rf "$d"' EXIT
env -u DATABASE_URL PGHOST="$d" PGPORT=35418 PGUSER=gradefixture PGDATABASE=postgres node tests/school-score-postgres.mjs
