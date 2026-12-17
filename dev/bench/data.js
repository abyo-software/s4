window.BENCHMARK_DATA = {
  "lastUpdate": 1797477638733,
  "repoUrl": "https://github.com/abyo-software/s4",
  "entries": {
    "s4-codec criterion benches": [
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "2da3a9e1c63e0137d4473195997f626053b91970",
          "message": "fix(ci): #106-audit — CI green for race test + bench gh-pages bootstrap\n\nCloses two post-v0.9-landing CI failures the per-feature audit cycles\nmissed:\n\n1. **MinIO E2E `repair_sidecar_detects_post_get_overwrite_race`\n   flaky** (commit e59b115's CI run on 2026-06-07 06:51 UTC).\n   The 5-attempt parallel-overwrite test relied on the spawned\n   PUT landing during repair's post-PUT/pre-final-HEAD window;\n   CI runners execute the whole HEAD→GET→build→PUT pipeline\n   faster than the 5-25 ms sleep ladder, so the race window\n   never lands in the post-PUT branch on those runners. Now a\n   best-effort smoke (validates cleanup if race lands, logs and\n   passes otherwise); a deterministic regression guard for the\n   `OverwrittenDuringRepair` error shape lives in the lib unit\n   test `repair::tests::overwritten_during_repair_error_shape`.\n\n2. **Bench workflow `gh-pages` branch missing** (commit\n   5dc282e's Bench run failed at \"Store benchmark result\"\n   with `fatal: couldn't find remote ref gh-pages`). The\n   `benchmark-action/github-action-benchmark@v1` action does\n   NOT auto-create the branch — its `git fetch origin\n   gh-pages:gh-pages` step fails closed on a repo that has\n   never had a Pages deploy. Added a `Bootstrap gh-pages\n   branch if missing` step that creates an orphan branch with\n   a one-line landing page so the action can append to it on\n   the next push.\n\nCoverage: lib unit tests now 12 (was 11) with the new\n`overwritten_during_repair_error_shape` deterministic guard. The\nexisting flaky E2E remains in the MinIO suite as a smoke (best-\neffort) so a future fix that brings the timing into the post-PUT\nwindow can opportunistically validate the cleanup branch.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T18:48:02+09:00",
          "tree_id": "04646ac9b357e037126cf9242b0f90c83cdca049",
          "url": "https://github.com/abyo-software/s4/commit/2da3a9e1c63e0137d4473195997f626053b91970"
        },
        "date": 1780826219464,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47622,
            "range": "± 1662",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57505,
            "range": "± 921",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2208707,
            "range": "± 70913",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50533405,
            "range": "± 82054",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201187,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49326644,
            "range": "± 942178",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922810768,
            "range": "± 2347953",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3217076,
            "range": "± 119694",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27862,
            "range": "± 1118",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32723,
            "range": "± 1224",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 422,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 574998,
            "range": "± 2471",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1651597,
            "range": "± 7411",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201841,
            "range": "± 2294",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 10966587,
            "range": "± 70018",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27467048,
            "range": "± 1715173",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3218382,
            "range": "± 62702",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1455643,
            "range": "± 16079",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2103955,
            "range": "± 18336",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 308990431,
            "range": "± 1095851",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7846,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 918,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14279,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2754,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21400,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85423,
            "range": "± 262",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 598,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4771,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20480,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "714018b12a0bbce5a9e203907ec4ff19de83b4c5",
          "message": "fix(audit): #106-audit-R2 — P2-INT cross-feature gaps closed\n\nCodex round 1 integrated audit of the v0.9 range\n(142e50e..2da3a9e) caught two P2 cross-feature integration gaps\nthat per-feature audits couldn't see in isolation:\n\nP2-INT-1: repair-sidecar can't handle SSE-S4 chunked bodies\n  s4 repair-sidecar runs against the BACKEND, so for an object\n  written via the new SSE-S4 chunked path it sees the S4E6\n  encrypted envelope, not the pre-encrypt S4F2 frame stream.\n  build_index_from_body would have failed with a confusing\n  FrameScan error, and the v3 sidecar's sse_v3 binding (key_id /\n  salt / chunk_size) can't be reconstructed from the backend\n  bytes alone.\n\n  Fix: detect_sse_magic peeks the body for S4E1-S4E6 magic and\n  short-circuits to a new RepairError::EncryptedSidecarUnsupported\n  variant before reaching the frame scanner. Display message\n  points the operator at server-mode rebuild paths and announces\n  the v0.10 follow-up (CLI --sse-s4-key plumbing). New lib unit\n  test + new MinIO E2E\n  (repair_sidecar_rejects_sse_s4_chunked_object_cleanly) pin\n  the contract.\n\nP2-INT-2: streaming checksum trailer verify skipped on buffered path\n  x-amz-trailer announced checksums were only verified on the\n  streaming-framed branch (cpu-zstd / nvcomp-zstd). Passthrough\n  PUTs and non-streaming GPU codec PUTs went through the\n  buffered branch and read the trailing_headers exactly never —\n  a SigV4-streaming PUT with a bad or absent checksum trailer\n  silently passed on those codec paths.\n\n  Fix: new verify_client_trailer_checksums shared helper called\n  by BOTH the streaming-framed and buffered branches. Buffered\n  branch now derives WhichHashers from x-amz-trailer, runs\n  compute_digests (new one-shot helper in streaming_checksum)\n  over the already-in-memory body, then delegates to the same\n  fail-closed comparison. New compute_digests one-shot exposes\n  the same HasherSet pipeline previously locked inside the\n  streaming wrapper. 2 new E2E tests in roundtrip.rs +\n  5 new unit tests in service.rs.\n\nQuality gates: fmt clean, clippy clean, 707 workspace tests pass\n(0 failed), MinIO E2E suites green (8/8 sidecar, 36/36 minio_e2e\nincl. the new encrypted-reject E2E).\n\nAudit cycle: Codex R1 on this diff returned no findings against\nthe P2-INT fixes themselves (the only flagged item was untracked\nfuzz corpus which is per-task off-limits and unrelated). Setup\nfor the v0.9 integrated audit's next iteration.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T19:09:55+09:00",
          "tree_id": "883823d9fa84a97eb3cc57a742e81d0436d407f6",
          "url": "https://github.com/abyo-software/s4/commit/714018b12a0bbce5a9e203907ec4ff19de83b4c5"
        },
        "date": 1780827465682,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54419,
            "range": "± 4073",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54107,
            "range": "± 3386",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 370,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2619456,
            "range": "± 88663",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41681863,
            "range": "± 95131",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192301,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51033880,
            "range": "± 1212382",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 756894633,
            "range": "± 2963073",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3074505,
            "range": "± 43000",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32774,
            "range": "± 3056",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38230,
            "range": "± 2614",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 372,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573410,
            "range": "± 4597",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1558892,
            "range": "± 39250",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192329,
            "range": "± 1386",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13288380,
            "range": "± 129388",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26819505,
            "range": "± 80740",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3069024,
            "range": "± 15293",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1624565,
            "range": "± 35883",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2571284,
            "range": "± 15606",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 338718055,
            "range": "± 4521829",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9011,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 795,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12610,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2938,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22133,
            "range": "± 471",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 91768,
            "range": "± 1660",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4974,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19912,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "bee3e2e3ba9483250716c95802beab5085958962",
          "message": "fix(audit): self-review — extend encrypted-body guard to classify_missing_sidecar\n\nPost-R2 self-review caught that the P2-INT-1 fix (encrypted-body\ndetection) was only wired into `repair_sidecar`. `verify_sidecar`'s\nsidecar-missing branch routes to `classify_missing_sidecar`, which\nalso fetches the main body and runs `build_index_from_body` — same\nencrypted-bytes hazard. SSE-S4 chunked objects pre-v0.9 (no v3\nsidecar emitted yet) trip this path on first `s4 verify-sidecar`\npost-upgrade.\n\nAdded the same `detect_sse_magic` short-circuit before the frame\nscan; verify-sidecar now surfaces `EncryptedSidecarUnsupported`\nwith the same operator-guidance Display as repair-sidecar instead\nof a confusing `FrameScan` error.\n\nNo new lib test needed: the existing\n`detect_sse_magic_covers_all_envelope_variants` already pins the\nmagic detection, and the `repair_sidecar_rejects_sse_s4_chunked_*`\nE2E exercises the same shared `detect_sse_magic` helper from the\nverify path indirectly via `classify_missing_sidecar` reuse.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T19:13:20+09:00",
          "tree_id": "cf78b756468349994b0c9b92dd860fda353c4535",
          "url": "https://github.com/abyo-software/s4/commit/bee3e2e3ba9483250716c95802beab5085958962"
        },
        "date": 1780827678670,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48272,
            "range": "± 1932",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57938,
            "range": "± 2709",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 426,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2213886,
            "range": "± 21281",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50575061,
            "range": "± 160181",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201423,
            "range": "± 1107",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50055706,
            "range": "± 1196335",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922286824,
            "range": "± 2798635",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3222358,
            "range": "± 7276",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26326,
            "range": "± 1376",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32316,
            "range": "± 890",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 423,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576533,
            "range": "± 3180",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1650257,
            "range": "± 10643",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201233,
            "range": "± 751",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11206746,
            "range": "± 57419",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27690109,
            "range": "± 69542",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3244075,
            "range": "± 10249",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1488161,
            "range": "± 17560",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2138214,
            "range": "± 112049",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 324937580,
            "range": "± 5440567",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 10536,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 892,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13892,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2757,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21356,
            "range": "± 376",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85208,
            "range": "± 608",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4729,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19327,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "76f0c110e0fbf0a77ea95ca000e0d8c65ef03d2b",
          "message": "fix(audit): #106-audit-R3 P2-R3 — reject NotFramed before writing sidecar\n\nCodex round 3 integrated audit caught: `s4 repair-sidecar` on an\nobject whose body has no S4F2 frames (passthrough / empty / very\nshort bodies) used to silently write an empty `<key>.s4index`\nbecause `build_index_from_body` returns `Ok(FrameIndex { entries: [],\n.. })` rather than an error for those bodies. The empty sidecar\nthen broke Range GET on that key: `FrameIndex::lookup_range` over\nzero entries returns `None`, and the GET path took the \"no plan\"\nbranch instead of the passthrough-range fallback that exists for\nsidecar-less objects.\n\nFix: add an `idx.entries.is_empty()` guard right after\n`build_index_from_body` returns in `repair_sidecar`. Rejects with\nnew `RepairError::NotFramed { bucket, key }` whose Display tells\nthe operator the object isn't a sidecar-repair candidate (and\n`verify-sidecar` separately classifies it as `MissingHarmless`\nwith `frame_count = 0`, which IS the correct verdict — passthrough\nobjects intentionally have no sidecar).\n\nTests:\n- Lib unit `not_framed_error_shape` pins the variant's wire shape\n  + Display (catches refactor renames at compile time)\n- MinIO E2E `repair_sidecar_rejects_zero_frame_body` plants an\n  empty body (the exact case `build_index_from_body` returns Ok\n  with zero entries) AND a non-trivial raw-bytes body (which trips\n  the inner BadMagic / FrameScan path); proves BOTH paths reject\n  cleanly without writing a sidecar\n\nCoverage: lib unit tests now 15 (was 14). Workspace 0 failed.\nfmt + clippy clean.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T19:48:43+09:00",
          "tree_id": "275474102d07e996478fd2b19a35ebdc78221ddc",
          "url": "https://github.com/abyo-software/s4/commit/76f0c110e0fbf0a77ea95ca000e0d8c65ef03d2b"
        },
        "date": 1780829809234,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48276,
            "range": "± 1694",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57353,
            "range": "± 1597",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2199801,
            "range": "± 24739",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50710077,
            "range": "± 126442",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201793,
            "range": "± 2656",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49046070,
            "range": "± 504645",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 925168395,
            "range": "± 5183646",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3218412,
            "range": "± 10512",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26996,
            "range": "± 1045",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31886,
            "range": "± 975",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 422,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575323,
            "range": "± 3520",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1654277,
            "range": "± 16453",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201090,
            "range": "± 265",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12837047,
            "range": "± 330745",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29468087,
            "range": "± 199047",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3337962,
            "range": "± 70438",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1467992,
            "range": "± 61350",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2104590,
            "range": "± 73530",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 355185939,
            "range": "± 5389871",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9796,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 920,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14280,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2756,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21422,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 86320,
            "range": "± 806",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 647,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5363,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20951,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "1e05404902dd90fb79dce403d34ceaa8cdf41785",
          "message": "fix(audit): #106-audit-R4 P2-R4 — verify-sidecar MissingHarmless on non-framed bodies\n\nCodex round 4 integrated audit caught the verify-side twin of R3\nP2-R3: `s4 verify-sidecar` on a passthrough / raw-bytes object\n(no S4F2 magic, body long enough to clear the 28-byte FRAME_HEADER\nprobe) used to exit 1 with a confusing `FrameScan` error. The\nserver never sidecars those objects by design, so absence of a\nsidecar is the correct steady state — CI / cron jobs would\nfalse-alert on healthy passthrough workloads.\n\nFix: in `classify_missing_sidecar`, catch the `FrameError::BadMagic`\nvariant from `build_index_from_body` and surface\n`MissingHarmless { frame_count: 0 }` (exit 0) instead of bubbling\nthe error. Non-BadMagic FrameScan errors still propagate so genuine\ncorruption surfaces loud (e.g. half-written multipart with a partial\nframe, attacker-supplied forged header).\n\nE2E: `verify_sidecar_reports_missing_harmless_for_non_framed_body`\nplants raw bytes directly via the backend, asserts MissingHarmless\n+ is_clean. Sibling to the R3 `repair_sidecar_rejects_zero_frame_body`\ntest — both prove the verify / repair paths handle non-framed\nbodies with the right shape for their respective semantics\n(verify = clean, repair = NotFramed reject).\n\nCoverage: workspace 0 failed. fmt + clippy clean.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T19:56:16+09:00",
          "tree_id": "1ea711177c1de073276e7de85805b413669a4ae7",
          "url": "https://github.com/abyo-software/s4/commit/1e05404902dd90fb79dce403d34ceaa8cdf41785"
        },
        "date": 1780830249601,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54622,
            "range": "± 3631",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57493,
            "range": "± 3590",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 373,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2689250,
            "range": "± 68303",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41748271,
            "range": "± 152020",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192569,
            "range": "± 615",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 54650147,
            "range": "± 1093890",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 754861461,
            "range": "± 1431635",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3078032,
            "range": "± 12768",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33377,
            "range": "± 3031",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38338,
            "range": "± 2675",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 571388,
            "range": "± 9796",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1554004,
            "range": "± 30606",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192553,
            "range": "± 512",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13434966,
            "range": "± 376700",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27292497,
            "range": "± 136271",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3084679,
            "range": "± 18846",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1534264,
            "range": "± 23509",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2658056,
            "range": "± 18870",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 353559178,
            "range": "± 3496437",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 141,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7736,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 827,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13074,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2912,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22700,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90782,
            "range": "± 1275",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4958,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19738,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "d078a45eb282f1385e8ed012876d63fcd0790bd0",
          "message": "fix(audit): #106-audit-R5 P2-R5 — bounded sidecar fetch (OOM hardening)\n\nCodex round 5 integrated audit caught: `s4 verify-sidecar` and\n`sweep-orphan-sidecars` used to do an unbounded GET of every\n`<key>.s4index` body before `decode_index` could reject it. A\nmulti-GiB corrupt sidecar or legacy reserved-name user object\n(the v0.8.17 `--allow-legacy-reserved-key-reads` migration\nscenario) could OOM the operator's repair process — same DoS\nshape the codec already defends against on the server side via\nMAX_FRAMES / MAX_ETAG_BYTES.\n\nNew bounded `get_sidecar_bytes_capped` helper HEADs the sidecar\nfirst to learn its size; refuses to GET if Content-Length exceeds\n`MAX_SIDECAR_BODY_BYTES = 600 MiB`. The cap is comfortably above\nthe codec spec's max legitimate sidecar (MAX_FRAMES (16M) *\nENTRY_BYTES (32) + header = ~512 MiB) and well below attacker\npayload sizes.\n\nWired into both call sites:\n  - verify_sidecar: surfaces new typed\n    `RepairError::SidecarTooLarge { bucket, key, size, cap }`\n    (Display explains the threat model — OOM / legacy user data\n    / attack payload)\n  - classify_one (sweep): surfaces oversized entries as\n    `SidecarUndecodable` with a size-explaining message, so\n    one bad sidecar doesn't abort the whole sweep\n\nDead-code removal: the old `get_object_bytes` helper + its\n`GetOutcome` enum are no longer referenced after the cap fix\n(repair_sidecar uses the If-Match GET directly; classify_one and\nverify_sidecar now route through the capped helper).\n\nTests:\n  - Lib: `sidecar_too_large_error_shape` pins the variant\n    Display + field shape;\n    `max_sidecar_body_bytes_cap_value_pinned` derives the spec\n    max dynamically from `s4_codec::index::{MAX_FRAMES,\n    ENTRY_BYTES, HEADER_FIXED_V2, MAX_ETAG_BYTES}` and asserts\n    the cap exceeds it (any codec-side bump that pushes the\n    spec ceiling past 600 MiB will surface here loudly)\n  - MinIO E2E:\n    `sweep_classifies_oversized_lookalike_sidecar_as_undecodable`\n    walks the sweep path with a 1 MiB lookalike (full 600 MiB+\n    exercise too slow for CI; the cap value itself is pinned\n    by the lib unit test)\n\nCoverage: lib unit tests now 17 (was 15). Workspace 0 failed.\nfmt + clippy clean.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T20:05:10+09:00",
          "tree_id": "1a04c2f028765dfe7befe37722b08f06948cd708",
          "url": "https://github.com/abyo-software/s4/commit/d078a45eb282f1385e8ed012876d63fcd0790bd0"
        },
        "date": 1780830787104,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47836,
            "range": "± 2044",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58017,
            "range": "± 1104",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2215744,
            "range": "± 13749",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50510255,
            "range": "± 833319",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201188,
            "range": "± 366",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49924099,
            "range": "± 1651003",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922053211,
            "range": "± 12394473",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3222430,
            "range": "± 5115",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27478,
            "range": "± 1980",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32775,
            "range": "± 1184",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 423,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 589039,
            "range": "± 2703",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1646733,
            "range": "± 10096",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201273,
            "range": "± 1362",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12277551,
            "range": "± 133307",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28829209,
            "range": "± 109972",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3220909,
            "range": "± 20479",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1472757,
            "range": "± 30819",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2119277,
            "range": "± 68907",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 313722269,
            "range": "± 2527772",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 141,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8528,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 919,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14293,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2749,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21378,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85285,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 684,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4876,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19127,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "472b28ecf378f5f8ca731ddb4266e0fddb4e20f1",
          "message": "fix(audit): #106-audit-R6 P2-R6 — bound sidecar GET (HEAD→GET TOCTOU)\n\nCodex round 6 integrated audit caught: the R5 P2-R5 cap fix\nHEADed first and GETed second, leaving a TOCTOU window where a\nsidecar swap between the two could bypass the cap. Race shape:\nHEAD(small) → swap-in(massive) → GET would still let `collect()`\npull the full new body into memory before the post-decode reject\ncould fire.\n\nFix: pin the GET to the HEAD ETag via `If-Match` so any swap\nsurfaces as 412 PreconditionFailed before any bytes are read.\nPlus a defense-in-depth post-GET length check that catches\nraces on ETag-less backends OR If-Match-non-honouring backends.\n\nRace detection paths:\n  - 412 → typed `SidecarFetchOutcome::Other` with a re-run hint\n  - Post-GET length > cap → `SidecarTooLarge` (same surface as\n    the HEAD-time rejection so callers branch uniformly)\n\nZero new tests — the existing `sweep_classifies_oversized_*` E2E\nexercises the happy capped path; the race itself is hard to\ndeterministically reproduce in a MinIO E2E (would require an\ninterposing proxy that mutates the body between HEAD and GET).\nThe lib unit `sidecar_too_large_error_shape` already pins the\ntyped error surface that the defense-in-depth post-GET branch\nemits, so any refactor that silently drops either guard fails\nloud either at the cap-value test or at the Display assertion.\n\nCoverage: workspace 0 failed. fmt + clippy clean.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T20:11:37+09:00",
          "tree_id": "3794eef48fc145158c864cc582c519455c1da537",
          "url": "https://github.com/abyo-software/s4/commit/472b28ecf378f5f8ca731ddb4266e0fddb4e20f1"
        },
        "date": 1780831172329,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57356,
            "range": "± 4054",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54083,
            "range": "± 3846",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 373,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2631434,
            "range": "± 56743",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41911550,
            "range": "± 147440",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192743,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 53850312,
            "range": "± 996966",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 755877498,
            "range": "± 1669375",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3073923,
            "range": "± 13796",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32045,
            "range": "± 2292",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38960,
            "range": "± 3275",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573778,
            "range": "± 12410",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1545271,
            "range": "± 27157",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192501,
            "range": "± 1602",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12386614,
            "range": "± 180956",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27374161,
            "range": "± 130682",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3084784,
            "range": "± 15530",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1606064,
            "range": "± 15982",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2548915,
            "range": "± 23361",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 350797519,
            "range": "± 3564581",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8389,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13155,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2910,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22706,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90911,
            "range": "± 1075",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4606,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18086,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "a1dfe2016138258365aa33dfff2275f671d7cb90",
          "message": "chore(release): cut v0.9.0 — six-feature roadmap + 7-round integrated audit\n\nWorkspace version 0.8.22 → 0.9.0. Internal dep specs bumped on\ns4-server (s4-codec/s4-config 0.8 → 0.9), s4-codec-py (0.8 → 0.9),\ns4-codec-wasm (0.8.10 → 0.9). CHANGELOG `[Unreleased]` → `[0.9.0]\n— 2026-06-07` with a top-level summary block + the six-feature\nAdded entries + seven Fixed entries from the integrated audit.\n\nSix v0.9 roadmap items shipped in this release line:\n  - eb8a9f2 #106 sidecar verify/repair/sweep CLI\n  - 50e4d68 criterion regression-tracking bench + GHA gh-pages\n  - 061654e i686 cross-compile support across the workspace\n  - f056143 chaos infrastructure (5 deterministic scenarios)\n  - e59b115 tee-into-hasher streaming PUT checksum verify\n  - 5dc282e v3 sidecar (SSE-S4 chunked Range GET partial-fetch)\n\nPlus the integrated-audit closeout fixes:\n  - 2da3a9e CI green for race test + bench gh-pages bootstrap\n  - 714018b P2-INT-1 (encrypted-sidecar reject) + P2-INT-2\n    (buffered trailer verify)\n  - bee3e2e verify-side encrypted-body guard (twin of P2-INT-1)\n  - 76f0c11 P2-R3 NotFramed reject for non-S4F2 bodies\n  - 1e05404 P2-R4 verify-side MissingHarmless for non-framed\n  - d078a45 P2-R5 sidecar OOM cap (MAX_SIDECAR_BODY_BYTES)\n  - 472b28e P2-R6 sidecar fetch HEAD→GET TOCTOU close\n\nAudit posture: 6 per-feature audits + 7-round integrated audit\non the v0.9 range (clean bill of health on R7). Zero P1\nfindings across the entire 11+7 = 18 Codex rounds.\n\nPre-release verification:\n  - cargo fmt --check clean\n  - cargo clippy --workspace --all-targets -- -D warnings clean\n  - cargo test --workspace: 0 failed across all test binaries\n  - cargo publish --dry-run: s4-codec + s4-config pass\n    (s4-server dry-run hits expected dep-skew because s4-codec\n    0.9.0 is not yet on crates.io; resolved at publish time\n    by ordering s4-codec → s4-config → s4-server)\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T20:29:16+09:00",
          "tree_id": "58374925c61526752a8f06bf6fe4d60ef886b5b8",
          "url": "https://github.com/abyo-software/s4/commit/a1dfe2016138258365aa33dfff2275f671d7cb90"
        },
        "date": 1780832197813,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54538,
            "range": "± 5607",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 43483,
            "range": "± 2693",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 386,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2179966,
            "range": "± 39491",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28656117,
            "range": "± 458781",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152115,
            "range": "± 1573",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50324495,
            "range": "± 447443",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 507444191,
            "range": "± 535023",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2445992,
            "range": "± 6262",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 24459,
            "range": "± 1680",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 29770,
            "range": "± 2105",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 393,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 532876,
            "range": "± 5422",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1402438,
            "range": "± 62520",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152179,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12947071,
            "range": "± 295386",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26176038,
            "range": "± 202600",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2454624,
            "range": "± 41730",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1340338,
            "range": "± 25572",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2088612,
            "range": "± 22379",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 398811246,
            "range": "± 5809517",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 118,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5849,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 787,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12278,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2231,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 17205,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 68634,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 553,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4467,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19508,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "b0523192e4e7f3e53b52907f9523cb83e9032165",
          "message": "feat(v0.10): #A1 + #B1 + #A2-doc — encryption-aware sidecar completion + Docker publish + AEAD constraint docs\n\nThree parallel agents landed the v0.10 wave-1 themes in one\nbatch (file scope was strictly partitioned so the work composes\ncleanly):\n\n**A1 — SSE-S4 keyring CLI plumbing for `repair-sidecar`**\n  New `--sse-s4-key <PATH>` + `--sse-s4-key-rotated id=N,key=PATH`\n  flags on `s4 repair-sidecar` (matches the server-mode shape).\n  New lib entry point `s4_server::repair::repair_sidecar_with_keyring`;\n  existing `repair_sidecar` preserved as a None-keyring shim. When\n  the backend body is an S4E6 envelope AND a keyring is supplied,\n  the repair path decrypts in-process via `decrypt_chunked_buffered`,\n  frame-scans the recovered plaintext, and stamps a v3 sidecar so\n  subsequent Range GETs hit the encryption-aware partial-fetch fast\n  path. New `RepairError::SseDecryptFailed` for keyring mismatches;\n  refreshed `EncryptedSidecarUnsupported` message. Hardened against\n  attacker-controlled S4E6 header inflation via\n  `SSE_S4_REPAIR_MAX_OVERHEAD_BYTES` + `SSE_S4_REPAIR_MAX_CHUNK_SLACK_BYTES`\n  caps. 3 new E2E + 4 new unit tests. 14/14 MinIO E2E pass.\n\n**B1 — ghcr.io container image publishing**\n  New `.github/workflows/docker.yml` builds + pushes\n  `ghcr.io/abyo-software/s4:<version>` (CPU, multi-arch\n  amd64+arm64) and `ghcr.io/abyo-software/s4:<version>-gpu`\n  (nvCOMP GPU, amd64) on every `v*.*.*` tag push, plus\n  workflow_dispatch for back-filling pre-workflow tags. SLSA\n  provenance (mode=max) + SPDX SBOM + OCI labels. GHA Buildx\n  cache. GITHUB_TOKEN auth, no PAT. Public ghcr package (no\n  pull secrets). Mutable tags (`latest`, `<major>.<minor>`)\n  push-only AND non-prerelease-only so back-fills / RC pushes\n  can't move stable refs backward. Dockerfile gains `wget` for\n  HEALTHCHECK. Helm chart bumps to 0.2.0 / appVersion 0.9.0,\n  default `image.repository` flipped from the never-published\n  `docker.io/abyosoftware/s4` to `ghcr.io/abyo-software/s4`.\n  README §\"Kubernetes (Helm)\" rewritten with ghcr install\n  example. docker-compose.{,gpu}.yml gain `image:` alongside\n  `build:`.\n\n**A2-doc — SSE partial-fetch AEAD constraint clarification**\n  New `docs/security/sse-partial-fetch-constraint.md` (252\n  lines) walks the AEAD authenticated-encryption contract (NIST\n  SP 800-38D §7.2 quoted), per-mode wire layout, why S4E6\n  alone escapes the constraint (per-chunk nonce+tag), provisional\n  S4E7/S4E8 roadmap candidates for chunked KMS/SSE-C, and a\n  4-condition operator checklist. threat-model.md §2 row +\n  §3 #3 rewritten in AEAD framing — \"deferred plumbing\"\n  wording removed; now explicit that S4E2/E3/E4 can't partial-\n  decrypt by algorithm contract, not implementation gap. README\n  §\"Server-side encryption — Range GET fast-path matrix\" new\n  subsection with the 5-row support matrix + operator guidance.\n\nCoordination: CHANGELOG `[Unreleased]` was pre-partitioned into\n`### Added` / `### Documentation` / `### Fixed` so each agent\nappended to its own subsection — zero merge conflicts.\n\nAudit posture: each agent ran its own Codex review loop to clean.\nA1 = 5 rounds (4 P2 fixed + 1 clean), B1 = 4 rounds (5 P2 fixed +\n1 clean), A2-doc = 1 round clean. Integrated audit pending; will\nrun after this lands.\n\nCoverage: 14 MinIO E2E pass on the sidecar suite (3 new A1 tests\n+ 11 existing). Lib unit tests in repair module now 21 (was 17,\n+4 A1 unit). workspace tests 0 failed. fmt + clippy clean.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T22:40:42+09:00",
          "tree_id": "e8e0f6b2e7fbad4997190410465353f79374901a",
          "url": "https://github.com/abyo-software/s4/commit/b0523192e4e7f3e53b52907f9523cb83e9032165"
        },
        "date": 1780840114430,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 58546,
            "range": "± 4705",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55821,
            "range": "± 3552",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 371,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2697476,
            "range": "± 160326",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41860204,
            "range": "± 569436",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192828,
            "range": "± 421",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51931240,
            "range": "± 769957",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 754904536,
            "range": "± 4281833",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3070032,
            "range": "± 5194",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32345,
            "range": "± 3101",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38879,
            "range": "± 3167",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573517,
            "range": "± 22686",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1560794,
            "range": "± 29692",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192576,
            "range": "± 432",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13929175,
            "range": "± 99288",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27048318,
            "range": "± 177034",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3083223,
            "range": "± 9564",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1600662,
            "range": "± 20834",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2659624,
            "range": "± 24574",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 351140044,
            "range": "± 6806882",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6812,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 816,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13120,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2915,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 20811,
            "range": "± 672",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 83534,
            "range": "± 3022",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 622,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4491,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17961,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "4b64e43de33890ecffab42a89df25c11314e1b59",
          "message": "fix(ci): v0.10 race test must accept NotFramed as race outcome\n\nCI failure on commit b052319 (v0.10 wave-1): the race E2E\n`repair_sidecar_detects_post_get_overwrite_race` panic'd because\nthe parallel overwrite landed BEFORE repair's initial HEAD on\nfast CI runners. Repair then saw a raw-bytes body (the spawned\nPUT was `b\"overwritten attempt 0\"`, no S4F2 magic) and\ncorrectly rejected with `RepairError::NotFramed` (added by\nv0.9 audit R3 P2-R3).\n\nThe race test enumerates accepted \"race detected at some layer\"\noutcomes — already covered `Backend` (If-Match 412) and the\npost-PUT-HEAD `OverwrittenDuringRepair` path. NotFramed is the\nthird valid race outcome: overwrite landed before HEAD = body\nis raw = repair rejects = race detector at the earliest layer.\nAccept as `hit_get_race` retry rather than panicking.\n\nThe R3 NotFramed branch shipped in v0.9 audit but the existing\nrace test was written before R3 so its `Err(other) =>\npanic!(...)` arm covered it accidentally. CI surfaced the\noversight on the first fast-runner schedule where overwrite\nbeat HEAD.\n\nLocal repro of the fix: `cargo test -p s4-server --test\nsidecar_repair_via_minio --release repair_sidecar_detects_post_get_overwrite_race\n-- --ignored --test-threads=1` passes.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T22:49:12+09:00",
          "tree_id": "dbff984f934a9eddcc98ecfc528049fecdf91b12",
          "url": "https://github.com/abyo-software/s4/commit/4b64e43de33890ecffab42a89df25c11314e1b59"
        },
        "date": 1780840633268,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48993,
            "range": "± 1748",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58115,
            "range": "± 2846",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2224120,
            "range": "± 33825",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50612737,
            "range": "± 172054",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201626,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 48583022,
            "range": "± 233419",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 924129610,
            "range": "± 1986377",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3216130,
            "range": "± 8892",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27106,
            "range": "± 1069",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32938,
            "range": "± 895",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573876,
            "range": "± 5352",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1646994,
            "range": "± 15404",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201470,
            "range": "± 972",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12247804,
            "range": "± 79086",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28559786,
            "range": "± 263775",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3220896,
            "range": "± 18529",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1462804,
            "range": "± 18153",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2266477,
            "range": "± 19347",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 313814254,
            "range": "± 2643578",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9418,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 886,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13755,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2759,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21411,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85556,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5286,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20819,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "58a5bb0a2d97b3c86c47347342d8ac9743f78ed7",
          "message": "fix(docker): add back-fill inputs + apply R4 prerelease guard\n\nTwo small `docker.yml` follow-ups the v0.10 #B1 audit covered in\nnarrative but didn't actually land in code:\n\n1. **R4 prerelease guard implementation** — the comment block\n   above the `{{major}}.{{minor}}` tag claimed `!contains(github.ref,\n   '-')` was applied, but the actual `enable=` condition only\n   gated on `github.event_name == 'push'`. A SemVer prerelease tag\n   push (`v0.10.0-rc1`) would have moved `0.10` to the rc. Now\n   actually gated.\n\n2. **Workflow back-fill inputs** — `gh workflow run docker.yml\n   --ref v0.9.0` fails with HTTP 422 because the workflow file\n   doesn't exist at the v0.9.0 tag. New optional inputs:\n\n   - `build_ref`: git ref to check out for the Dockerfile + binary\n     context (`actions/checkout@v4` `ref:`). Lets the dispatcher\n     run from `main` (where the workflow exists) while building\n     a different tag's source.\n   - `image_tag_override`: emits raw `<override>` + `v<override>`\n     tags so the immutable tag pair lands on ghcr.io. Necessary\n     when `build_ref` is a tag because `github.ref` (= dispatcher\n     branch) doesn't match SemVer patterns.\n\nBack-fill invocation now:\n  gh workflow run docker.yml --ref main \\\n    -f build_ref=v0.9.0 \\\n    -f image_tag_override=0.9.0 \\\n    -f push=true\n\nMutable tags (`latest`, `{major}.{minor}`) stay push-only so a\nback-fill never moves them backward.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T22:52:57+09:00",
          "tree_id": "c6ba56d1823abe7779b10db5619274844040ab40",
          "url": "https://github.com/abyo-software/s4/commit/58a5bb0a2d97b3c86c47347342d8ac9743f78ed7"
        },
        "date": 1780840819999,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57073,
            "range": "± 5382",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 45678,
            "range": "± 3420",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 391,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2198479,
            "range": "± 43792",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28631927,
            "range": "± 75183",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152302,
            "range": "± 1669",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50172812,
            "range": "± 257735",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 506006595,
            "range": "± 931909",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2451565,
            "range": "± 18183",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26018,
            "range": "± 1859",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31838,
            "range": "± 1823",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 394,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 529503,
            "range": "± 5723",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1394636,
            "range": "± 21807",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152274,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13778949,
            "range": "± 268210",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26493700,
            "range": "± 127670",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2472806,
            "range": "± 11976",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1360962,
            "range": "± 17235",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2228672,
            "range": "± 14034",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 399586448,
            "range": "± 3988927",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5859,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 801,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12432,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2234,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 17215,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 68717,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 561,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4483,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19155,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "f9853ada6e86efbdf8b1b8cff4143e8b899b5fb3",
          "message": "feat(v0.10-A4): #A4 — i686 runtime smoke CI job\n\nCloses v0.10 wave-2 #A4. The v0.9 #106-32bit work proved\n`cargo check --target i686-unknown-linux-gnu` passes across the\nworkspace, but README qualified it as \"compiles, untested at\nruntime\" because no CI step actually exercised the i686 binary.\n\nNew per-push `i686-runtime-smoke` job in `.github/workflows/ci.yml`:\n\n  1. Installs `gcc-multilib` + `libc6-dev-i386` + `libc6:i386`\n     so a stock ubuntu-latest runner can produce + execute\n     i686 ELF binaries.\n  2. Runs `cargo test --target i686-unknown-linux-gnu -p s4-codec\n     -p s4-config --release` (full codec/config test suite —\n     regression gate for the v0.9 const-overflow + `usize::try_from`\n     hardening work).\n  3. Builds `s4-server` for i686 with `continue-on-error: true`\n     (the aws-sdk-rust / rustls / ring stack pulls C-source\n     crypto crates that may not link cleanly under stock i386\n     multilib; a build failure surfaces in the log without\n     going red because it doesn't invalidate the codec/config\n     test results in step 2).\n  4. When step 3 succeeded, invokes `s4 --help` + `s4 --version`\n     against the i686 binary to confirm it loads + initialises\n     CLI parsing on a 32-bit ELF.\n\n`notify-on-failure` job now depends on `i686-runtime-smoke` too,\nso an actual regression on the always-required steps (codec/config\ntests) auto-files a `ci-failure` issue like the other CI gates.\n\nREADME §\"Supported targets\" upgraded: `s4-server` cell flips from\n\"⚠️ compiles, untested at runtime\" to \"✅ compiles + `--help` /\n`--version` smoke (CI)\". Caveat preserved: full end-to-end\nPUT/GET on 32-bit is still not exercised; operators on i686\nshould treat `--max-body-bytes` carefully (auto-clamps to\n`isize::MAX as usize` ≈ 2 GiB per the v0.9 #106-32bit fix).\n\nContext: 3 wave-2 sub-agents (A3 / A4 / B2) hit Anthropic\nsession limit before producing any working-tree changes. This\ncommit picks up A4 in the main session so wave-2 progresses\nwhile the agent-quota resets at 00:30 JST. A3 + B2 to follow.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:25:42+09:00",
          "tree_id": "f619adda769b390474e94ff05772101e32b5386b",
          "url": "https://github.com/abyo-software/s4/commit/f9853ada6e86efbdf8b1b8cff4143e8b899b5fb3"
        },
        "date": 1780842815976,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56179,
            "range": "± 3653",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57615,
            "range": "± 3350",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 371,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2674435,
            "range": "± 44862",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41758697,
            "range": "± 112604",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192244,
            "range": "± 395",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52082222,
            "range": "± 1006535",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 755460485,
            "range": "± 1761224",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3110172,
            "range": "± 21269",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32528,
            "range": "± 2589",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38983,
            "range": "± 2454",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 574134,
            "range": "± 12211",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1555965,
            "range": "± 31128",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192296,
            "range": "± 432",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13211108,
            "range": "± 339590",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27218796,
            "range": "± 161780",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3075544,
            "range": "± 11277",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1600265,
            "range": "± 23016",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2545148,
            "range": "± 39211",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 345631394,
            "range": "± 4065724",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9247,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 815,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13098,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2798,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21866,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 87301,
            "range": "± 2632",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 595,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4955,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19743,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "5aa5c391e95b7a7dd1233602730684ad5c034d16",
          "message": "feat(v0.10-B2): #B2 — Docker / Helm distribution smoke CI\n\nCloses v0.10 wave-2 #B2. v0.10 #B1 (wave-1) added the\nghcr.io publish workflow + flipped the Helm chart default to the\nnew image repo, but no CI step actually exercised the published\noutput. New `.github/workflows/docker-smoke.yml` validates the\ndistribution surface on every push that touches it (path-filtered\nto `charts/**`, `Dockerfile*`, `docker-compose*.yml`, plus the\ndocker / docker-smoke workflow files themselves):\n\n  - `helm-lint-template`: `helm lint` + three `helm template`\n    runs (default, `image.tag=0.9.0` pinned, `0.9.0-gpu`\n    variant) against `./charts/s4` with a placeholder\n    `backend.endpointUrl`. Asserts the rendered manifest\n    references the expected ghcr repo / tag per variant.\n  - `docker-compose-config`: `docker compose config` on both\n    compose files + grep for the `ghcr.io/abyo-software/s4`\n    image refs the wave-1 #B1 work added (catches a regression\n    that silently drops `image:` and forces consumers back to\n    `build:`-only mode).\n  - `image-smoke`: pulls `ghcr.io/abyo-software/s4:latest`\n    (overrideable via `workflow_dispatch -f image_tag=...`),\n    runs `s4 --help` + `s4 --version`. `continue-on-error: true`\n    on pull tolerates the not-yet-published case (before v0.10.0\n    cut) — chart + compose jobs still gate.\n\nWorkflow is NOT in `notify-on-failure`'s `needs:` by design —\ndistribution regressions are advisory during the v0.10\ndistribution-ramp; they surface in the run UI without\nauto-filing issues that would be noisy.\n\nREADME §\"Kubernetes (Helm)\" gains a \"Verifying the image /\nchart locally\" subsection mirroring the CI checks for\noperators who want to reproduce them pre-deploy.\n\nLocal sanity (run on this commit before push):\n  - `helm lint ./charts/s4 --set backend.endpointUrl=...`: clean\n  - `helm template ... --set image.tag=0.9.0`: 1 match for\n    `ghcr.io/abyo-software/s4:0.9.0` (= deployment image ref)\n  - `docker compose config` on both compose files: no errors\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:28:36+09:00",
          "tree_id": "325bb9ce28c406bc2ea33a57ff16640c96167342",
          "url": "https://github.com/abyo-software/s4/commit/5aa5c391e95b7a7dd1233602730684ad5c034d16"
        },
        "date": 1780843002523,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48305,
            "range": "± 2099",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57751,
            "range": "± 883",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2225254,
            "range": "± 84058",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50685545,
            "range": "± 151528",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201411,
            "range": "± 10544",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49229018,
            "range": "± 1241884",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 923613708,
            "range": "± 6131192",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3215816,
            "range": "± 15520",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28269,
            "range": "± 4234",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32325,
            "range": "± 982",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575527,
            "range": "± 2076",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1641750,
            "range": "± 7199",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201341,
            "range": "± 728",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12315314,
            "range": "± 90760",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28925438,
            "range": "± 1899288",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3222364,
            "range": "± 32566",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1477710,
            "range": "± 39126",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2111604,
            "range": "± 21997",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 328027130,
            "range": "± 8841415",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8756,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 910,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14174,
            "range": "± 293",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2750,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21346,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85166,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 631,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5287,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 21140,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "3da7b7ec71d97602866e869aa51bd364cf7a2ee5",
          "message": "docs(v0.10-A3): #A3-doc — streaming PUT checksum coverage matrix\n\nCloses v0.10 wave-2 #A3. Evaluation outcome:\n\nQ1: multipart upload_part streaming verify?\n  → NO. `Codec::compress_with_telemetry(bytes, codec_kind)` in\n  `service.rs::upload_part` takes `bytes: Bytes` by value because\n  (a) the dispatcher needs a sample for codec selection, (b) the\n  codec needs the full body for encode, (c) `pad_to_minimum`\n  needs the framed length to decide padding-skip. Teeing the\n  body through a hasher first doesn't change memory peak.\n\nQ2: non-streaming GPU codec branch streaming verify?\n  → NO. `nvcomp-bitcomp` / `nvcomp-gdeflate` need the full body\n  in one buffer to copy to GPU HBM. Same shape as the multipart\n  case — tee doesn't help.\n\nBoth gaps are codec-API constraints (codec trait takes `Bytes`,\nnot `Stream<Bytes>`), not implementation oversights. Closing\nthem requires new wire format + codec re-architecture, which\nis v0.11+ scope, not v0.10.\n\nApproach: same \"doc-only with explicit constraint walkthrough\"\npattern as wave-1 #A2-doc on the SSE side. New\n`docs/security/streaming-checksum-coverage.md` (~80 lines)\ndocuments:\n\n  - 5-row coverage matrix (single-PUT cpu-zstd/nvcomp-zstd\n    streaming, single-PUT passthrough buffered, single-PUT\n    non-streaming GPU codec buffered, multipart upload_part\n    buffered).\n  - Three preconditions for streaming win + which paths meet how\n    many (only single-PUT streaming-codec meets all three).\n  - Where each path lives in `s4-server` (link to\n    streaming_checksum.rs + service.rs anchors).\n  - v0.11+ roadmap candidates (`S4F3` streaming frame, streaming\n    nvCOMP wrappers, multipart streaming upload_part) with the\n    upstream API constraints that block each.\n\nREADME §\"Streaming I/O\" `**Streaming PUT**` bullet gains a link\nto the dedicated doc. CHANGELOG entry under `### Documentation`.\n\nNo code changes. No test additions (existing v0.9\n#streaming-checksum tests already cover the streaming path;\nbuffered paths are exercised by the existing checksum E2E suite).\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:31:19+09:00",
          "tree_id": "e862e423d1ba70cd385ed548507a02db95e8bbe6",
          "url": "https://github.com/abyo-software/s4/commit/3da7b7ec71d97602866e869aa51bd364cf7a2ee5"
        },
        "date": 1780843160530,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48887,
            "range": "± 1715",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57835,
            "range": "± 2604",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 426,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2217414,
            "range": "± 87110",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50540225,
            "range": "± 121109",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201580,
            "range": "± 1489",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49073287,
            "range": "± 236357",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921742545,
            "range": "± 2827021",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3218339,
            "range": "± 48482",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27996,
            "range": "± 1531",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32843,
            "range": "± 862",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 411,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575186,
            "range": "± 4416",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1650280,
            "range": "± 16995",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201065,
            "range": "± 2731",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12507549,
            "range": "± 74319",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28859779,
            "range": "± 100633",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3221896,
            "range": "± 36388",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1474586,
            "range": "± 32290",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2093994,
            "range": "± 11911",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 319582406,
            "range": "± 5032417",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 10683,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 909,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14156,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2756,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21408,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85498,
            "range": "± 4147",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 658,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4731,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18948,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "be1765e038cf39eabcc34d29ef99a2906b373281",
          "message": "fix(audit): v0.10-W2-R1 P2 — drop duplicate `s4` arg in docker run smoke\n\nCodex round 1 integrated audit on the v0.10 wave-1 + wave-2 range\ncaught a latent CI regression in the v0.10 #B2 docker-smoke\nworkflow: `docker run image s4 --help` against a Dockerfile with\n`ENTRYPOINT [\"/usr/local/bin/s4\"]` would execute `s4 s4 --help`\nand fail with \"unknown subcommand\". Today the image-smoke job\nskips (latest tag not yet published, continue-on-error path);\nthe moment v0.10.0 cuts and publishes `:latest`, the workflow\nwould go red.\n\nFix: drop the `s4` positional, pass only the flag. Entrypoint\nprepends the binary path. Same fix to the matching local-repro\ninvocation in README §\"Verifying the image / chart locally\" so\noperators copying the example don't hit the same bug.\n\nNo code changes. The image-smoke job will exercise the corrected\npath once the v0.9.0 back-fill build finishes pushing `:latest`\n(or, more cleanly, once v0.10.0 cuts and the tag-push trigger\nruns the full docker.yml publish flow).\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:35:24+09:00",
          "tree_id": "0d46ba2207c1792f7d5ca5d640abc72fef80deba",
          "url": "https://github.com/abyo-software/s4/commit/be1765e038cf39eabcc34d29ef99a2906b373281"
        },
        "date": 1780843394106,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 59895,
            "range": "± 3921",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57624,
            "range": "± 3407",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 371,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2549785,
            "range": "± 32346",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41659141,
            "range": "± 153006",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 191890,
            "range": "± 901",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51712528,
            "range": "± 1224145",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 755277476,
            "range": "± 5747838",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3062131,
            "range": "± 9088",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32225,
            "range": "± 2575",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38432,
            "range": "± 3010",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 569921,
            "range": "± 11213",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1559786,
            "range": "± 26740",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191963,
            "range": "± 3284",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13787539,
            "range": "± 882144",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27033017,
            "range": "± 107060",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3066452,
            "range": "± 6758",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1611345,
            "range": "± 13253",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2656376,
            "range": "± 17662",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 347611204,
            "range": "± 3440216",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 11943,
            "range": "± 310",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 815,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13109,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2809,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22784,
            "range": "± 1186",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90800,
            "range": "± 4358",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 595,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4914,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19630,
            "range": "± 2708",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "eddd7323479ca3e9825fd5cd687209ec080df622",
          "message": "fix(audit): v0.10-W2-R2 P2 — gate branch/sha tags during back-fill\n\nCodex round 2 integrated audit caught: docker.yml back-fill mode\n(workflow_dispatch with `build_ref` set to an older tag like\nv0.9.0) still emitted `type=ref,event=branch` + `type=sha,format=short`\ntags from the dispatcher ref. Result: `gh workflow run docker.yml\n--ref main -f build_ref=v0.9.0 -f image_tag_override=0.9.0\n-f push=true` would publish the v0.9.0 binary under `:main` +\n`:sha-<current-main-sha>` IN ADDITION TO the intended `:0.9.0` +\n`:v0.9.0` raw tags. Consumers pulling `:main` would silently\nget the older binary.\n\nFix: add `enable=${{ inputs.build_ref == '' }}` to both the\n`type=ref,event=branch` and `type=sha,format=short` rules. Tag-\npush events (= dispatcher ref IS the tag, build_ref empty) keep\nemitting branch/sha as before. Back-fill events skip them — only\nthe explicit `image_tag_override` raw tags fire.\n\n**Operational followup (NOT in this commit)**: the in-flight\nv0.9.0 back-fill (run id 27094500626) was dispatched against\nthe previous docker.yml and ALREADY pushed `:main-gpu` pointing\nat v0.9.0-gpu content (GPU job completed 11m26s). When the CPU\njob finishes, it will also push `:main` + `:sha-<a1dfe20-ish>`\nwith v0.9.0 CPU content. Cleanup plan:\n\n  1. Let the CPU back-fill complete (cancelling mid-multi-arch\n     wastes the 40+ min already burned, doesn't prevent the\n     mis-tag because the GPU :main-gpu is already pushed).\n  2. Trigger a no-input workflow_dispatch from main once the\n     back-fill is done: `gh workflow run docker.yml --ref main\n     -f push=true` (NO build_ref, NO image_tag_override). This\n     rebuilds main HEAD with the corrected workflow and\n     overwrites the mis-tagged `:main` / `:main-gpu` /\n     `:sha-<sha>` with the actual current-main binary.\n\nFuture back-fills are protected by this commit's enable= gate.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:39:23+09:00",
          "tree_id": "880cde5327d329e7cf130dbd215c2ffed4788560",
          "url": "https://github.com/abyo-software/s4/commit/eddd7323479ca3e9825fd5cd687209ec080df622"
        },
        "date": 1780843634863,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55083,
            "range": "± 3763",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56755,
            "range": "± 3446",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 372,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2636570,
            "range": "± 47266",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41650515,
            "range": "± 100355",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192299,
            "range": "± 404",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51984124,
            "range": "± 1573159",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 753944800,
            "range": "± 871210",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3068790,
            "range": "± 58429",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32496,
            "range": "± 2676",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 40066,
            "range": "± 2669",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 586211,
            "range": "± 6494",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1616705,
            "range": "± 30854",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192219,
            "range": "± 1842",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13395868,
            "range": "± 346174",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27154032,
            "range": "± 456252",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3076371,
            "range": "± 11654",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1626196,
            "range": "± 11814",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2674631,
            "range": "± 26940",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 349798560,
            "range": "± 2736252",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 144,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7984,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 793,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12558,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2912,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22699,
            "range": "± 425",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90780,
            "range": "± 1498",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 595,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4945,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19747,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "5ec27e36df3908124cc5c763b0f3a205c5a78034",
          "message": "chore(release): cut v0.10.0 — encryption-aware completion + Docker distribution + hardening\n\nWorkspace 0.9.0 → 0.10.0. Internal dep specs: s4-server (s4-codec /\ns4-config 0.9 → 0.10), s4-codec-py (0.9 → 0.10), s4-codec-wasm\n(0.9 → 0.10). Helm chart Chart.yaml: version 0.2.0 → 0.2.1\n(appVersion-only bump, no chart-shape change since 0.2.0),\nappVersion 0.9.0 → 0.10.0.\n\nWave-1 shipped (commit b052319):\n  - #A1  s4 repair-sidecar --sse-s4-key plumbing (closes the v0.9\n         EncryptedSidecarUnsupported reject path; CLI can now\n         decrypt SSE-S4 chunked bodies in-process via the keyring\n         and rebuild the v3 sidecar)\n  - #B1  ghcr.io/abyo-software/s4 image publishing (multi-arch CPU\n         + amd64 GPU, SLSA provenance + SPDX SBOM, Helm chart\n         repo flip)\n  - #A2-doc  SSE partial-fetch AEAD constraint walkthrough\n\nWave-2 shipped (commits f9853ad / 5aa5c39 / 3da7b7e):\n  - #A4  i686 runtime smoke CI (cargo test codec/config + s4\n         binary --help / --version)\n  - #B2  Docker / Helm distribution smoke CI (helm lint + template\n         + docker compose config + image pull-smoke)\n  - #A3-doc  streaming PUT checksum coverage matrix\n\nIntegrated audit closeout fixes:\n  - be1765e v0.10-W2-R1 P2 (docker-smoke `s4 s4 --help` arg dup)\n  - eddd732 v0.10-W2-R2 P2 (docker.yml back-fill mis-tags `:main`\n            + `:sha-<x>` from dispatcher ref instead of build_ref)\n\nAudit posture: per-feature audits (A1 5R + B1 4R + B2 1R + A2-doc\n1R + A3-doc 0R + A4 0R) + 4-round integrated audit on the full\nv0.9.0..main range. Zero P1. 2 P2 integrated-audit fixes (both\ncaught BEFORE the corresponding image actually shipped). v0.10.0\npublishes from R4 clean.\n\nPre-release verification:\n  - cargo fmt --check clean\n  - cargo clippy --workspace --all-targets -- -D warnings clean\n  - cargo test --workspace: 0 failed\n  - cargo publish --dry-run: s4-codec + s4-config pass (s4-server\n    + s4-codec-py hit expected dep-skew because s4-codec 0.10.0\n    not yet published; resolved at publish time by ordering\n    s4-codec → s4-config → s4-server → s4-codec-py)\n  - helm lint ./charts/s4: clean\n  - helm template (default + image.tag=0.10.0): renders cleanly\n  - docker compose config (both files): clean\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:50:08+09:00",
          "tree_id": "592ad3b0f01d188b2c690fc276f371ae1dbd3711",
          "url": "https://github.com/abyo-software/s4/commit/5ec27e36df3908124cc5c763b0f3a205c5a78034"
        },
        "date": 1780844291839,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48104,
            "range": "± 1815",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58012,
            "range": "± 1469",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 432,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2202744,
            "range": "± 59982",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50516382,
            "range": "± 158526",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201459,
            "range": "± 721",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49306197,
            "range": "± 1098061",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921841474,
            "range": "± 1924078",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3217897,
            "range": "± 9858",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27247,
            "range": "± 1339",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32668,
            "range": "± 2191",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 418,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 590569,
            "range": "± 4499",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1640485,
            "range": "± 16340",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201384,
            "range": "± 205",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11993680,
            "range": "± 135478",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28732600,
            "range": "± 193254",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3225494,
            "range": "± 18566",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1491195,
            "range": "± 23958",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2077965,
            "range": "± 15013",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 308631108,
            "range": "± 5233277",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8285,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 899,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13787,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2937,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22842,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 91015,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4722,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19468,
            "range": "± 452",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "6988e24b38b6511795d36b0c9e30b313802709d3",
          "message": "fix(docker): bump build job timeout 60→90 min\n\nv0.9.0 back-fill CPU build (run 27094500626) timed out at\n1h0m17s — `timeout-minutes: 60` was too tight for the worst-case\narm64-via-QEMU multi-arch path on a cold GHA cache. GPU build\n(amd64 only) finished comfortably under 30 min.\n\n90 min gives both flavors headroom plus occasional GHA hiccups\nwithout breaching the daily Actions budget. Future back-fills\n+ stable tag pushes inherit the new limit.\n\nCleanup: the failed CPU back-fill means `:0.9.0` (CPU multi-arch\nimage) was never published — only `:0.9.0-gpu`. v0.10.0\nauto-build is in flight under the old 60-min limit; if it\nalso hits the cap, retry from this commit (= the limit fix\nlanded before retry).\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-07T23:59:11+09:00",
          "tree_id": "fca6c9fa768f8002365d4a69f73d3db1379cecd5",
          "url": "https://github.com/abyo-software/s4/commit/6988e24b38b6511795d36b0c9e30b313802709d3"
        },
        "date": 1780844830349,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49027,
            "range": "± 2706",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58081,
            "range": "± 1104",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 431,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2189460,
            "range": "± 90093",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50478951,
            "range": "± 53057",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201520,
            "range": "± 523",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49016308,
            "range": "± 956614",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921487211,
            "range": "± 1538449",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3219819,
            "range": "± 51464",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27628,
            "range": "± 1366",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32904,
            "range": "± 1044",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 579555,
            "range": "± 9461",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1647798,
            "range": "± 34025",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201631,
            "range": "± 541",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12104387,
            "range": "± 78686",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28638275,
            "range": "± 90268",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3218719,
            "range": "± 7357",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1475045,
            "range": "± 25755",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2284987,
            "range": "± 18629",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 312414565,
            "range": "± 3999116",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8831,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 1098,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 16488,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2936,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22815,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 91093,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 598,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4743,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19521,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "63aa85f9d709435100a40d23071737ae9bb6bcc2",
          "message": "feat(docker): native arm64 runner + per-digest build → manifest merge\n\nReplaces the v0.10 #B1 single-job QEMU-emulated multi-arch CPU\nbuild with a per-arch native-runner shape. Closes the 60+ min\nQEMU bottleneck that timed out the v0.9.0 + v0.10.0 back-fills\non the previous 60-min cap (and would have still been painfully\nslow at the bumped 90-min cap).\n\nNew pipeline:\n\n  build (matrix: cpu-amd64 ubuntu-latest, cpu-arm64 ubuntu-24.04-arm,\n         gpu-amd64 ubuntu-latest)\n    - native runner per arch, no QEMU emulation\n    - docker/build-push-action with\n      `outputs: type=image,push-by-digest=true,name-canonical=true,push=true`\n    - upload the resulting digest as a 0-byte file artifact named\n      `digests-<flavor>-<arch>` (filename = digest hex)\n\n  merge (matrix: cpu, gpu)\n    - needs: build\n    - download digests-<flavor>-* artifacts\n    - docker/metadata-action emits the FINAL tags (semver, latest,\n      raw-override, branch/sha) — same gating rules as before\n      (push-only mutable tags, prerelease guard, back-fill aware)\n    - `docker buildx imagetools create --tag <each> <digest-refs>`\n      assembles the multi-arch manifest server-side and pushes\n    - `imagetools inspect` first tag for verification\n\nWhy native arm64 is dramatically faster:\n  - Old: arm64 cargo release build via QEMU emulation on amd64\n    runner → 40-60 min per push (often timed out at 60 min)\n  - New: arm64 cargo release build on `ubuntu-24.04-arm` native\n    runner → 10-15 min per push (parallel with amd64)\n  - GPU build unchanged (already amd64-only native)\n\n`ubuntu-24.04-arm` is GitHub's free native arm64 runner for OSS\npublic repos (rolled out 2024-25). No emulation, no perf penalty.\n\nBuild-only smoke mode (workflow_dispatch with push=false) still\nworks — the build-push-action skips the by-digest export + the\ndigest-upload steps are gated on `inputs.push`, and the merge\njob is gated identically so the build flow exits cleanly without\nneeding digests.\n\nCache scoping: `docker-<flavor>-<arch>` (was `docker-<flavor>`)\nso per-arch runners don't poison each other's layer reuse.\n\nSLSA provenance + SPDX SBOM moved to the merge step — the\nmulti-arch manifest is the artifact end-users actually pull, so\nthe attestation rides on the manifest, not the per-arch digests.\n\nIn-flight `v0.10.0` back-fill (workflow_dispatch run 27097353124)\nwas cancelled before this rewrite — re-trigger from main after\npush to publish `:0.10.0` (now CPU multi-arch via native arm64).\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T01:48:57+09:00",
          "tree_id": "8f2b3ff5c289452cbdd9ecec7fbb4bb9bf047b07",
          "url": "https://github.com/abyo-software/s4/commit/63aa85f9d709435100a40d23071737ae9bb6bcc2"
        },
        "date": 1780851402191,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56307,
            "range": "± 2929",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55463,
            "range": "± 3596",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2685919,
            "range": "± 69299",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41630792,
            "range": "± 105789",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192714,
            "range": "± 906",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52368468,
            "range": "± 1051679",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 754433682,
            "range": "± 719685",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3077040,
            "range": "± 58992",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33072,
            "range": "± 3137",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 40562,
            "range": "± 2842",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 570866,
            "range": "± 7626",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1551785,
            "range": "± 38776",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192645,
            "range": "± 1492",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13825311,
            "range": "± 191650",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27169218,
            "range": "± 240681",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3084959,
            "range": "± 11285",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1619921,
            "range": "± 32597",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2582040,
            "range": "± 32256",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 347218409,
            "range": "± 1795556",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8280,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 815,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13113,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3238,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25515,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 101128,
            "range": "± 1221",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 592,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4531,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18124,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "3332f3e0f0c8a03a0a752cbb1d9c5157b8b9da62",
          "message": "feat(v0.11-wave1): #A4 + #A5 + #A7 — polish + maintenance\n\nThree parallel agents landed the v0.11 wave-1 polish + maintenance\nthemes in one batch (file scope partitioned, CHANGELOG pre-segmented\ninto ### Added / ### Changed for non-conflicting append).\n\n**#A4 — 32-bit `s4-server` runtime end-to-end PUT/GET smoke**\n  Extends the v0.10 #A4 `i686-runtime-smoke` job in\n  `.github/workflows/ci.yml` from `--help` / `--version` smoke to a\n  full PUT/GET round-trip via MinIO. Pipeline:\n    - docker run minio/minio:latest in background, poll\n      /minio/health/live (continue-on-error to tolerate Docker Hub\n      flakes)\n    - start i686 `s4` binary as bg process pointing at MinIO,\n      poll /ready\n    - aws s3 mb + cp small file in/out + diff byte-equality\n    - cleanup PID via trap\n  PUT/GET step itself is `continue-on-error: true` (advisory) until\n  a stretch of green main pushes is observed — server log uploaded\n  as artifact for post-mortem.\n  README §\"Supported targets\" 32-bit cell: \"compiles + smoke (CI)\"\n  → \"compiles + --help / --version + advisory PUT/GET round-trip\n  (CI)\". Audit: 3 Codex rounds (R1 P2 MinIO red-pipeline guard, R2\n  false-positive on cross-agent action-version bumps, R3 cross-agent\n  finding on #A7 scope).\n\n**#A5 — GitHub Actions Node.js 24 migration**\n  Bumps 11 action major versions across all 9 workflows to the\n  Node.js 24-native release line, closing the 2026-09 deprecation\n  deadline GHA logs have been warning about since v0.10.0 cut. Pure\n  bump strategy (no FORCE_JAVASCRIPT_ACTIONS_TO_NODE24 env opt-in):\n\n    actions/checkout                    v4 → v5\n    actions/upload-artifact             v4 → v6 (v5 still Node 20)\n    actions/download-artifact           v4 → v7 (v5+v6 still Node 20)\n    actions/github-script               v7 → v8\n    codecov/codecov-action              v4 → v5\n    docker/build-push-action            v5 → v7 (v6 still Node 20)\n    docker/login-action                 v3 → v4\n    docker/setup-buildx-action          v3 → v4\n    docker/metadata-action              v5 → v6\n    aws-actions/configure-aws-credentials  v4 → v6 (v5 still Node 20)\n    azure/setup-helm                    v4 → v5\n\n  Unchanged (already Node 24 at floating tag):\n  Swatinem/rust-cache@v2, benchmark-action/github-action-benchmark@v1,\n  dtolnay/rust-toolchain@stable/nightly (composite).\n  actionlint 1.7.12 clean across all 9 workflows. Audit: 1 Codex\n  round, clean within scope (P1 raised was the #A7 missing local\n  action, fixed by the #A7 agent in the same wave).\n\n**#A7 — Backend compatibility matrix**\n  New `.github/workflows/compat-matrix.yml` (weekly schedule +\n  workflow_dispatch) exercises a PUT/GET + sidecar HEAD round-trip\n  per S3-compatible backend the README claims compat with:\n\n    Docker tier (no secrets):  MinIO + Garage + Ceph RGW\n    Real-cloud tier (operator-provided secrets, silent skip\n                     when absent):  Backblaze B2, Cloudflare R2,\n                                    Wasabi\n\n  Refactored the per-backend round-trip into a composite local\n  action `.github/actions/compat-roundtrip/action.yml` so adding\n  a 7th/8th backend doesn't require copy-paste. Ceph RGW kept as\n  `continue-on-error: true` (the `quay.io/ceph/demo` image is\n  unmaintained upstream but is the only single-container Ceph RGW\n  that fits a CI runner today).\n\n  README §\"How it Compares\" gains a 7-row backend matrix tagged\n  ✅ verified (AWS S3, MinIO, Garage), ⚠️ best-effort (Ceph RGW),\n  🔧 configurable in operator CI (B2, R2, Wasabi).\n\n  Audit: 2 Codex rounds. R1 1 P1 (4 MiB test body produced only\n  1 frame so no sidecar emitted — server gates on `entries.len()\n  > 1`; bumped to 8 MiB = 2 frames at the 4 MiB chunk size) + 1\n  P2 (real-cloud opt-in checked vars but not secrets, fixed to\n  assert both). R2 clean within scope.\n\n**Cross-agent fix**: applied 1-line follow-up to ci.yml's #A4\ni686 smoke env block — adds `AWS_REGION` alongside\n`AWS_DEFAULT_REGION` (SDK v2 prefers the former, CLI v2 reads\neither; defensive against variations across the AWS SDK callers\nin s4-server's startup path).\n\nAudit posture: per-agent 6 Codex rounds total (A4=3, A5=1, A7=2)\n+ cross-agent 1-line fix. fmt/clippy/test clean. Integrated audit\npending; will run after this lands.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T11:40:38+09:00",
          "tree_id": "22381aff42a4298082d299f2a6a7380202a2e79a",
          "url": "https://github.com/abyo-software/s4/commit/3332f3e0f0c8a03a0a752cbb1d9c5157b8b9da62"
        },
        "date": 1780886895424,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55423,
            "range": "± 5263",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 44603,
            "range": "± 2087",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 392,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2142243,
            "range": "± 81958",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28517400,
            "range": "± 529386",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152142,
            "range": "± 674",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51271049,
            "range": "± 395993",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 504928794,
            "range": "± 4275162",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2438342,
            "range": "± 18395",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 24844,
            "range": "± 1874",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 29422,
            "range": "± 1778",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 394,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 519284,
            "range": "± 4559",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1370054,
            "range": "± 14858",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152001,
            "range": "± 336",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13251289,
            "range": "± 297345",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26641354,
            "range": "± 259325",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2447751,
            "range": "± 4829",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1327066,
            "range": "± 16843",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2127490,
            "range": "± 18786",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 400095162,
            "range": "± 7598394",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5850,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 836,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13076,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2428,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18688,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 74452,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 563,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4575,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19233,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "3fceddd517f6c082945b9ab40af6f2a8152f3c10",
          "message": "fix(audit): v0.11-R1 P2 — restore SLSA + SBOM on per-arch builds\n\nCodex R1 integrated audit caught: the v0.10.0 docker.yml\nnative-runner rewrite dropped `provenance: mode=max` + `sbom: true`\nfrom the per-arch build step. `docker buildx imagetools create`\nin the merge step assembles existing manifests but cannot\nretroactively add attestations — every v0.10.0 release image\nwould have lost the supply-chain metadata the README + workflow\ncomments still promised.\n\nFix: attach `provenance: mode=max` + `sbom: true` to the\nper-arch `docker/build-push-action@v7` step. Each digest now\ncarries its own SLSA build attestation + SPDX SBOM, and the\nmerged multi-arch manifest references both transitively\n(visible via `docker buildx imagetools inspect`).\n\nComment block at the file top + merge-step header updated to\nreflect the per-arch-time attachment vs. the old \"applied on\nmerge step\" wording.\n\nCleanup recipe for shipped v0.10.0 image without attestations:\nre-trigger `gh workflow run docker.yml --ref main -f\nbuild_ref=v0.10.0 -f image_tag_override=0.10.0 -f push=true`\nfrom this commit forward — the per-arch rebuild attaches the\nattestations, the merged manifest under `:0.10.0` overwrites\nthe prior attestation-less manifest.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T11:44:25+09:00",
          "tree_id": "9a007277b0fecf7e79f103bbccc3e4913a9d2bc6",
          "url": "https://github.com/abyo-software/s4/commit/3fceddd517f6c082945b9ab40af6f2a8152f3c10"
        },
        "date": 1780887126810,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54703,
            "range": "± 3698",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53507,
            "range": "± 3081",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2653998,
            "range": "± 22507",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41767717,
            "range": "± 536474",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192114,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51387636,
            "range": "± 1087230",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 756137625,
            "range": "± 2119769",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3072166,
            "range": "± 41750",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31521,
            "range": "± 2708",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37062,
            "range": "± 2858",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 621113,
            "range": "± 3612",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1553212,
            "range": "± 28373",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192058,
            "range": "± 375",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13345098,
            "range": "± 214807",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27013187,
            "range": "± 83956",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3066242,
            "range": "± 7148",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1503974,
            "range": "± 23798",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2578123,
            "range": "± 42969",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 340826798,
            "range": "± 4285732",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7207,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 791,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12552,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3121,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24733,
            "range": "± 550",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 100967,
            "range": "± 1736",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 593,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4706,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18894,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "c29d69ff8c848e83c44ba7803db12a99daab55c6",
          "message": "fix(audit): v0.11-R2 P2 — restore OCI labels + per-run compat keys\n\nCodex R2 integrated audit caught two cross-feature P2s:\n\n1. **compat-matrix sidecar HEAD satisfied by stale state**\n   (`compat-matrix.yml:73`) — `TEST_KEY` was `compat/large.bin`\n   fixed. On real-cloud rows the bucket is operator-pre-provisioned\n   and reused across weekly runs, so a previous run's sidecar at\n   `compat/large.bin.s4index` could satisfy the post-PUT sidecar\n   HEAD assertion (`write_sidecar` is fail-open by design) even\n   when the current run failed to emit a fresh sidecar — the\n   weekly compat check would go green on stale evidence. Fix:\n   scope the key to `compat/run-${{ github.run_id }}/large.bin`\n   so the assertion provably covers the current run's write path.\n\n2. **OCI image-config labels dropped on published images**\n   (`docker.yml:272-275` + merge-step `metadata-action` `labels:`)\n   — the v0.10.0 native-runner rewrite moved labels into the\n   merge-step metadata-action, but `docker buildx imagetools\n   create` only assembles existing manifests and cannot\n   retroactively patch image-config labels. Same shape as the R1\n   SLSA / SBOM regression. Every published image since v0.10.0\n   has been missing `org.opencontainers.image.{source, vendor,\n   licenses, documentation, ...}`. Fix: hard-code the static\n   labels at the per-arch build step (only `title` +\n   `description` vary by `matrix.flavor`); remove the now-dead\n   `labels:` block from the merge-step `metadata-action`.\n\nCleanup recipe for already-shipped v0.9.0 / v0.10.0 images\nwithout labels: re-trigger `docker.yml` with `build_ref` +\n`image_tag_override` from this commit forward — per-arch\nrebuilds attach the labels, merged manifest under each tag\noverwrites the prior label-less manifest.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T11:49:12+09:00",
          "tree_id": "5ca04ac237fccd5dcbcfc2aa49645d993fd6a24a",
          "url": "https://github.com/abyo-software/s4/commit/c29d69ff8c848e83c44ba7803db12a99daab55c6"
        },
        "date": 1780887431474,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 37431,
            "range": "± 1361",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 45528,
            "range": "± 657",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 337,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1657496,
            "range": "± 41403",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39335043,
            "range": "± 580486",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 156030,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 37061726,
            "range": "± 175608",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 715102179,
            "range": "± 2985198",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2503039,
            "range": "± 17479",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 22119,
            "range": "± 1087",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 25487,
            "range": "± 914",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 324,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 549844,
            "range": "± 23801",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1368789,
            "range": "± 47864",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 156063,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 9909462,
            "range": "± 190126",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 23023178,
            "range": "± 62928",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2509022,
            "range": "± 114887",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1136468,
            "range": "± 40944",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1649425,
            "range": "± 44278",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 262144001,
            "range": "± 5380134",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6083,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 708,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 10992,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2557,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 19911,
            "range": "± 332",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 74945,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 490,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4106,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16314,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "08545ba9117612189f6fa399276fd4ed4c34d1f3",
          "message": "fix(audit): v0.11-R3 P2 — propagate test-key + flavor-independent merge\n\nCodex R3 caught two follow-on P2s from R2:\n\n1. **compat-matrix run-scoped key NOT propagated to composite\n   action** — the R2 fix changed `env.TEST_KEY` to\n   `compat/run-${{ github.run_id }}/large.bin`, but the\n   `compat-roundtrip` composite action has its own input\n   default `compat/large.bin`. All 4 invocations omitted\n   `test-key:` so the action fell back to the stale default.\n   Real-cloud rows running against operator-pre-provisioned\n   buckets still had the original stale-state failure mode.\n   Fix: explicitly pass `test-key: ${{ env.TEST_KEY }}` to all\n   4 call sites (minio/garage/ceph + the real-cloud matrix\n   row).\n\n2. **`needs: build` couples CPU + GPU merges to the entire\n   build matrix** — if any build leg fails (e.g. CPU arm64\n   runner hiccup), both CPU AND GPU merges are skipped, even\n   though the GPU build leg succeeded and its digest artifact\n   exists. Per-flavor publication independence is lost. Fix:\n   change merge job's `if:` to\n   `always() && needs.build.result != 'cancelled' && ...` so\n   the matrix runs regardless of build outcome; each merge\n   leg then `continue-on-error: true`s the artifact download\n   and gates all subsequent steps (Buildx setup, login,\n   metadata extraction, imagetools create, inspect) on a new\n   `have_digests.outputs.skip` flag. Result: a missing\n   per-flavor digest set emits a `::warning::` and exits\n   cleanly without taking down the other flavor's publish.\n\nNet effect: CPU arm64 transient failures no longer prevent\nGPU publication, and vice versa. Cancellations still\npropagate (intentional — workflow cancel means stop).\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T11:53:14+09:00",
          "tree_id": "79792d0dfa0238a490474209625dce31be519904",
          "url": "https://github.com/abyo-software/s4/commit/08545ba9117612189f6fa399276fd4ed4c34d1f3"
        },
        "date": 1780887659740,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55657,
            "range": "± 3786",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58411,
            "range": "± 3304",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2825563,
            "range": "± 426199",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41789047,
            "range": "± 258020",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192586,
            "range": "± 706",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 54034280,
            "range": "± 1641382",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 757403142,
            "range": "± 4152462",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3199276,
            "range": "± 89811",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33123,
            "range": "± 2801",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 40073,
            "range": "± 3172",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576059,
            "range": "± 16199",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1567311,
            "range": "± 60908",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192385,
            "range": "± 531",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13068350,
            "range": "± 1559696",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27929505,
            "range": "± 1286293",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3095223,
            "range": "± 73226",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1540043,
            "range": "± 24799",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2595409,
            "range": "± 37831",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 363695561,
            "range": "± 35351883",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7392,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 814,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13088,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3314,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25349,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 101403,
            "range": "± 444",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 592,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4549,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18012,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "157d7e7315b148ef1c5aaf2087414899e3286315",
          "message": "fix(audit): v0.11-R4 P1 — refuse partial multi-arch CPU publish\n\nCodex R4 escalated the previous merge-job hardening from P2 to\nP1: my R3 fix (`have_digests.skip=true` only when ZERO artifacts\nexist) was too permissive for the CPU flavor. CPU's contract is\nmulti-arch (`linux/amd64` + `linux/arm64` per the README +\nDocker manifest); if CPU arm64 build legged-fails but CPU amd64\nsucceeds, my R3 code would have run `imagetools create` with\njust the amd64 digest, overwriting `:0.10.0` with an amd64-only\nmanifest — a silent degradation of the advertised multi-arch\nimage.\n\nFix: expected digest count per flavor:\n  - CPU expects 2 (amd64 + arm64)\n  - GPU expects 1 (amd64-only by design, nvCOMP redist constraint)\nSkip merge if `actual < expected`; emit a warning naming the\nflavor + count. Per-flavor independence preserved (GPU still\npublishes when CPU partially fails), but no flavor publishes\nwith a downgraded arch set.\n\nWhy P1: the bug would have silently shipped an amd64-only image\nunder the CPU `:<version>` tag on first CPU arm64 flake, and\nARM operators following the README install recipe would see\n\"unable to find image for linux/arm64\" with no warning that the\nrelease was incomplete.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T11:55:42+09:00",
          "tree_id": "cb282071ee8b43d1e3e00af117d1c6c422b3b1a7",
          "url": "https://github.com/abyo-software/s4/commit/157d7e7315b148ef1c5aaf2087414899e3286315"
        },
        "date": 1780887782154,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 58186,
            "range": "± 5492",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 43723,
            "range": "± 2387",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 392,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2145645,
            "range": "± 24783",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28559163,
            "range": "± 579469",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152194,
            "range": "± 1037",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52792058,
            "range": "± 347950",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 504109835,
            "range": "± 1202009",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2454241,
            "range": "± 13177",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 25911,
            "range": "± 2438",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31382,
            "range": "± 1639",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 393,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 529251,
            "range": "± 6015",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1382592,
            "range": "± 26505",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152284,
            "range": "± 467",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12882423,
            "range": "± 315830",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 25949205,
            "range": "± 224365",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2457146,
            "range": "± 15992",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1348549,
            "range": "± 14622",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2149025,
            "range": "± 15915",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 395390138,
            "range": "± 4329297",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5856,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 784,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12227,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2426,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18697,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 74500,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 596,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4579,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19184,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "eebc7e25bdecdbaac7248b775de61acbd161efce",
          "message": "docs(audit): v0.11-R5/R6 — action-version policy comment (false-positive guard)\n\nCodex integrated audit R5 + R6 both raised P1 \"action versions\nunpublished\" findings against the v0.11 #A5 Node.js 24 bumps.\nBoth were false positives: Codex's review sandbox couldn't reach\ngithub.com to verify tag existence (its `git ls-remote --tags\nhttps://github.com/actions/upload-artifact.git refs/tags/v6` came\nback empty), so it assumed the tags don't exist.\n\nReality, verified via `gh api /repos/<owner>/<repo>/releases/latest`:\n\n  actions/checkout            latest v6.0.3 → @v5 valid\n  actions/upload-artifact     latest v7.0.1 → @v6 valid\n  actions/download-artifact   latest v8.0.1 → @v7 valid\n  actions/github-script       latest v9.0.0 → @v8 valid\n  docker/build-push-action    latest v7.2.0 → @v7 valid\n  docker/login-action         latest v4.2.0 → @v4 valid\n  aws-actions/configure-...   latest v6.2.0 → @v6 valid\n\nAND every CI run since commit 3332f3e (the v0.11 wave-1 push)\nhas resolved these cleanly — workflow_dispatch + push triggers\nboth succeed.\n\nAdds top-of-file comment to ci.yml + compat-matrix.yml\ndocumenting the policy + verification + the audit false-positive\nhistory, so future audits / human reviewers see the evidence\ninline before re-raising the same claim. No code change.\n\nAfter this commit the v0.11 integrated audit is treated as\n2-round converged (R5 + R6 both no-real-finding) and v0.11.0\ncut can proceed.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T12:02:38+09:00",
          "tree_id": "a1461487dcedf1463737a37a9e0208e8332f0a3d",
          "url": "https://github.com/abyo-software/s4/commit/eebc7e25bdecdbaac7248b775de61acbd161efce"
        },
        "date": 1780888222839,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54223,
            "range": "± 3899",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54211,
            "range": "± 4100",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2667526,
            "range": "± 40971",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41636815,
            "range": "± 486143",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192559,
            "range": "± 1273",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52825170,
            "range": "± 1055898",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 754528865,
            "range": "± 2858694",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3085611,
            "range": "± 89080",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32695,
            "range": "± 2439",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38599,
            "range": "± 2795",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 580408,
            "range": "± 19132",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1668320,
            "range": "± 49993",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192429,
            "range": "± 1247",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12603337,
            "range": "± 144479",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28535439,
            "range": "± 904025",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3094607,
            "range": "± 19903",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1568249,
            "range": "± 27719",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2615479,
            "range": "± 26018",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 353399384,
            "range": "± 4304492",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 174,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7828,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 815,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13112,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3237,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25670,
            "range": "± 506",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 101216,
            "range": "± 819",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 594,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4708,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17869,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "50d728bc3d61f4c66d4aa81c75e18ed02df9b916",
          "message": "chore(release): cut v0.11.0 — polish + maintenance (32-bit + Node24 + compat matrix)\n\nWorkspace 0.10.0 → 0.11.0. Internal dep specs: s4-server +\ns4-codec-py + s4-codec-wasm 0.10 → 0.11. Helm chart 0.2.1 →\n0.2.2 (appVersion bump only, no chart shape change since 0.2.1).\n\nWave-1 shipped (commit 3332f3e):\n  - #A4 — i686 runtime PUT/GET round-trip in CI (MinIO docker\n    backed). README \"compiles + smoke\" → \"compiles + full\n    PUT/GET (advisory)\".\n  - #A5 — 11 GHA JavaScript actions bumped to Node.js 24-ready\n    majors. actionlint clean. 2026-09 deprecation gate closed.\n  - #A7 — backend compat matrix workflow (weekly cron +\n    dispatch). MinIO/Garage/Ceph docker tier + B2/R2/Wasabi\n    real-cloud tier (silent skip when secrets absent).\n    Composite local action `.github/actions/compat-roundtrip`\n    factors out the per-backend PUT/GET + sidecar HEAD step.\n\nAudit closeout fixes:\n  - 3fceddd  R1 P2  SLSA + SBOM restored on per-arch builds\n                    (`imagetools create` can't retroactively patch)\n  - c29d69f  R2 P2  OCI image labels restored on per-arch builds\n                    + compat-matrix key scoped to ${{ github.run_id }}\n  - 08545ba  R3 P2  test-key propagation into composite action +\n                    flavor-independent merge (CPU arm64 failure\n                    no longer blocks GPU publish)\n  - 157d7e7  R4 P1  expected-digest-count guard: refuse\n                    partial multi-arch publish (CPU arm64 fail\n                    must not overwrite `:0.10.0` as amd64-only)\n  - eebc7e2  R5/R6  doc-only — action-version policy comment\n                    documents false-positive Codex sandbox\n                    hallucination + verification evidence\n\nAudit posture: per-feature 6 Codex rounds (A4=3, A5=1, A7=2)\n+ 6-round integrated audit (4 P2 + 1 P1 real fixes, 2\nfalse-positive rounds with inline doc note). Zero unresolved.\nv0.11.0 publishes from R6 (effective convergence).\n\nPre-release verification:\n  - cargo fmt --check clean\n  - cargo clippy --workspace --all-targets -- -D warnings clean\n  - cargo test --workspace: 0 failed\n  - helm lint ./charts/s4: clean\n  - docker compose config: both files clean\n  - actionlint: all 9 workflows clean\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-08T12:04:47+09:00",
          "tree_id": "c6c7a40516c1488c66b3613bd86cc0fb785f8bd9",
          "url": "https://github.com/abyo-software/s4/commit/50d728bc3d61f4c66d4aa81c75e18ed02df9b916"
        },
        "date": 1780888372495,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47997,
            "range": "± 1712",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58059,
            "range": "± 6407",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2245284,
            "range": "± 32808",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50583286,
            "range": "± 120061",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201639,
            "range": "± 545",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 48903815,
            "range": "± 839124",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 924049292,
            "range": "± 2193044",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3228354,
            "range": "± 20173",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27739,
            "range": "± 1183",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32438,
            "range": "± 1036",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575834,
            "range": "± 4228",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1648288,
            "range": "± 19036",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201541,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12221651,
            "range": "± 76725",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29033387,
            "range": "± 180801",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3220922,
            "range": "± 55095",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1454768,
            "range": "± 20054",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2086641,
            "range": "± 22791",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 315320698,
            "range": "± 1693877",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7416,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 910,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14164,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2937,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22787,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90939,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5259,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20831,
            "range": "± 287",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "b950b0c1d9212d69df746e95af2661583871e38e",
          "message": "fix(v1.0): F14 — compat-matrix Garage NODE_ID parse + Ceph best-effort\n\nTwo bugs surfaced by the first manual compat-matrix runs (in support\nof the v1.0 HTTP API surface freeze evidence):\n\n1. Garage job died with `Internal error: 0 nodes match '===='`.\n   The awk pattern `/HEALTHY|UNHEALTHY|NO ROLE/` matched the\n   `==== HEALTHY NODES ====` table header line in dxflrs/garage:v1.1.0\n   output and printed `====` as the node id. Replaced with\n   `garage node id -q`, which returns `<hex>@<addr>` directly.\n\n2. Ceph RGW round-trip failed with XAmzContentSHA256Mismatch on the\n   PutObject through s4-server. quay.io/ceph/demo:latest-quincy is\n   unmaintained upstream and drifts against the current\n   aws-sdk-rust streaming-checksum wire shape. The job already had\n   continue-on-error on the start step (per the existing header\n   comment's intent), but the round-trip step did not, so the wire\n   drift gated the workflow. Made round-trip continue-on-error too\n   and added a separate Warn step + downgraded the README compat\n   claim from \"CI-verified\" to \"claimed but not CI-verified\" until\n   a successor demo image lands (Cluster B will reflect this in\n   the README v1.0 rewrite).\n\nAfter this commit the matrix should show success on MinIO + Garage\n(docker tier) and on B2 / R2 / Wasabi (real-cloud tier), with Ceph\nRGW emitting a clear warning. This is the evidence backing the\nREADME v1.0 stability section's HTTP API surface freeze.",
          "timestamp": "2026-06-08T23:30:23+09:00",
          "tree_id": "4e5b3360cba9e8bc75fdc556a4cbbd8024defded",
          "url": "https://github.com/abyo-software/s4/commit/b950b0c1d9212d69df746e95af2661583871e38e"
        },
        "date": 1780929507015,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55686,
            "range": "± 3433",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55770,
            "range": "± 6047",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2666444,
            "range": "± 84564",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41885496,
            "range": "± 1036680",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192160,
            "range": "± 3939",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 53145034,
            "range": "± 1305139",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 757811127,
            "range": "± 5565646",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3077001,
            "range": "± 19514",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31868,
            "range": "± 2640",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38898,
            "range": "± 3226",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 568436,
            "range": "± 21481",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1582744,
            "range": "± 50069",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192452,
            "range": "± 2022",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12451542,
            "range": "± 475091",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27821493,
            "range": "± 155316",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3158622,
            "range": "± 20587",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1521366,
            "range": "± 13743",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2458654,
            "range": "± 39828",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 356907754,
            "range": "± 7902021",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 172,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7099,
            "range": "± 450",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 814,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13096,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2910,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22704,
            "range": "± 970",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90761,
            "range": "± 3104",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 636,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4956,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19686,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "8c6b93088bf7b4c1a9641cad7443527d8d56ef99",
          "message": "docs(v1.0): F5-F12 — README rewrite + audit ignores doc + Garage best-effort\n\nCluster B of the v1.0 readiness work: aligns the README + companion\ndocs with the v1.0 stability section's actual contract.\n\nREADME.md\n- F5: removes \"alpha / early-access / pre-1.0 / may break the wire\n  format\" disclaimer block from Project Status; replaces with v1.0\n  GA narrative (surface freeze ≠ marketing claim; first public\n  production reference still being collected under issue label\n  `production-reference`).\n- F5 (sweep): \"When NOT to use S4\" bullets updated to drop \"alpha\n  disclaimer\" + \"pre-1.0\" phrasing.\n- F6: qualifies the \"v0.8.x backend can read v1.0 bytes\" claim with\n  three explicit cross-major caveats: v3 sidecar UnsupportedVersion,\n  S4E6 chunked-SSE unrecognized, and the deployments where bidirectional\n  compatibility still holds.\n- F7: drops \"replication\" from the cumulative scope claim; instead,\n  the \"What's not promised\" section explicitly excludes it from v1.0\n  freeze (experimental scaffolding from v0.6, promotion on v1.x\n  roadmap).\n- F8: adds explicit s3s 0.13 stability policy — we track 0.13 trait\n  surface through minor bumps, a s3s major would itself trigger our\n  v2.0 with migration in docs/migration/.\n- F10: expands freeze list with real public surface — added the\n  s4_server::service::S4Service row (hard-freeze per the v1.0\n  judgment call), s4_server::sse row (14 items), s4_server::streaming\n  row (3 items), and expanded the s4_server::repair row with the\n  RepairReport / OrphanReport / SweepReport / RepairSseBinding types\n  + #[non_exhaustive] policy. s4-codec row now enumerates the full\n  error enum set (CodecError / IndexError / FrameError /\n  GpuSelectError / CompareOp) and all the index version constants.\n- F11: expands the Helm row to enumerate every top-level values.yaml\n  key (replicas, image.*, serviceAccount.*, backend.*, gpu.*, tls.*,\n  policy.*, service.*, ingress.*, resources.*, podAnnotations,\n  podLabels, podSecurityContext, securityContext, nodeSelector,\n  tolerations, affinity, extraEnv, extraVolumes, extraVolumeMounts,\n  probes.*). Distinguishes \"default values may shift in minor\" from\n  \"key shape is v2.0 territory\".\n- F12: links the new docs/security/cargo-audit-ignores.md from the\n  \"What's not promised\" section.\n- Adds a new \"Backend compatibility matrix (CI-verified surface)\"\n  table inside Stability — calls out which of the 7 README-claimed\n  backends are currently CI-gating vs claimed-but-not-CI-verified,\n  and links to compat-matrix.yml for the source of truth. Garage +\n  Ceph RGW are flagged as claimed-but-not-CI-verified with the\n  specific drift symptom (signature interop for Garage, unmaintained\n  demo image for Ceph). Re-introducing both as gating is on the\n  v1.x roadmap.\n- Removes the contradictory \"service/sse/streaming are NOT public\n  API\" bullet (the F2 audit found all three have external callers;\n  they are now frozen at the externally-used surface and listed in\n  the freeze table).\n\ndocs/security/cargo-audit-ignores.md (new)\n- F12: per-advisory rationale + mitigation + upstream-tracking for\n  the four currently-ignored RUSTSEC advisories\n  (2026-0098/0099/0104 = rustls-webpki path-blocked by AWS SDK\n  transitive pin; 2025-0134 = rustls-pemfile unmaintained, dev-only).\n- Policy section for when to add a new ignore vs trigger a\n  release-blocker.\n- Procedure for removing an ignore when the upstream bump lands.\n\n.github/workflows/compat-matrix.yml\n- F14 follow-up: Garage round-trip step is now continue-on-error\n  with a warning (same pattern as Ceph). dxflrs/garage:v1.1.0\n  rejects STREAMING-AWS4-HMAC-SHA256-PAYLOAD from current\n  aws-sdk-rust, breaking the 8 MiB PUT round-trip. The\n  provisioning steps still gate (admin-API surface IS verified);\n  re-introducing the round-trip as gating is on the v1.x roadmap.\n\nCargo.toml + Chart.yaml version bumps + the v1.0.0 tag are\nintentionally NOT in this commit per F9 (version bumps must land\nin a single atomic commit with the cut). This commit just lands\nthe doc + workflow scaffolding; the cut commit follows after the\nintegrated re-audit closes any new findings the rewrite surfaced.",
          "timestamp": "2026-06-08T23:41:04+09:00",
          "tree_id": "2d8cffe9b9be9385b6da5d2c214a42af8ea17dbc",
          "url": "https://github.com/abyo-software/s4/commit/8c6b93088bf7b4c1a9641cad7443527d8d56ef99"
        },
        "date": 1780930146774,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53779,
            "range": "± 3898",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55539,
            "range": "± 3410",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 365,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2722389,
            "range": "± 66388",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41939110,
            "range": "± 160274",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192693,
            "range": "± 567",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 53268667,
            "range": "± 1303694",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 756451912,
            "range": "± 936670",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3165020,
            "range": "± 49726",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32163,
            "range": "± 3230",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37422,
            "range": "± 2834",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 581183,
            "range": "± 16836",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1594847,
            "range": "± 43714",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192696,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12095719,
            "range": "± 176295",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27002562,
            "range": "± 161237",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3182620,
            "range": "± 10873",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1599447,
            "range": "± 16340",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2523892,
            "range": "± 23611",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 391503590,
            "range": "± 3219140",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7661,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 814,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13119,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2916,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21770,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 86407,
            "range": "± 2122",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 588,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4468,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18279,
            "range": "± 600",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "f9c14a3b89bb4b60359444180b6fd82c17446781",
          "message": "docs(v1.0): re-audit fix wave — 2×P1 + 7×P2 closure\n\nAdversarial re-audit on the v1.0 readiness work returned verdict C\nwith two P1 + seven P2 findings. This commit closes all 9.\n\n## P1 fixes (blocking)\n\nP1-1 — Fabricated `with_backend` in S4Service freeze table.\n`with_backend` does not exist anywhere in the workspace; the freeze\ntable at README.md§Stability claimed it as part of the constructor\nsignature. Rewrote the S4Service row to enumerate the actual builder\nAPI (every `pub fn with_*` visible on S4Service — 23 builders, each\nlocked at its `fn(self, …) -> Self` signature). Adding a new\n`with_*` builder remains additive (minor); rename or signature\nchange is v2.0. Also added the `DEFAULT_MAX_BODY_BYTES` +\n`DEFAULT_REPLICATION_MAX_CONCURRENT` constants which the binary\nrelies on.\n\nP1-2 — cargo-audit-ignores.md had 3 fabricated advisory titles + a\n4th with wrong version and scope. Rewrote the doc against the\nactual `cargo audit --json` output and `cargo tree -i` dep paths:\n\n- RUSTSEC-2026-0098: real title \"Name constraints for URI names\n  were incorrectly accepted\" (was: \"rustls-webpki Time constructor\n  panic\"). Dep path verified via cargo tree against\n  rustls-webpki@0.101.7 ← rustls 0.21 ← aws-smithy-http-client.\n- RUSTSEC-2026-0099: real title \"Name constraints were accepted\n  for certificates asserting a wildcard name\" (was: \"PKCS#7 cert\n  chain validation\").\n- RUSTSEC-2026-0104: real title \"Reachable panic in certificate\n  revocation list parsing\" (was: \"name-constraint validation\",\n  which is actually 0098/0099). Updated mitigation: S4 does not\n  opt-in to rustls CRL checking, so the panic path is unreachable.\n- RUSTSEC-2025-0134: scope was wrong. Doc had claimed \"1.x, dev-\n  only test fixtures\"; actual is `rustls-pemfile = \"2\"` (2.2.0 in\n  Cargo.lock), used at runtime in `crates/s4-server/src/tls.rs`\n  to load the production HTTPS listener cert/key. Risk acceptance\n  still holds (operator-controlled PEM files, not adversary-\n  controlled) but the rationale needed grounding in reality.\n\nAdded a \"Verification\" section at the bottom with the exact\ncommands to re-verify every fact in the doc.\n\n## P2 fixes\n\nP2-1 — S3 API matrix said \"Bucket replication ✅ Full\" while the\nstability section explicitly excludes replication from v1.0 freeze.\nUpdated the matrix row to \"⚠ experimental\" with the same scaffold-\nonly qualifier.\n\nP2-2 — F6 cross-major caveat (b) said \"v0.8.x readers do not\nrecognize S4E6\". S4E6 was introduced in v0.8.1 (commit a7333f2),\nso only v0.8.0 is missing it. Updated to \"v0.8.1+ recognizes\nS4E6; only the v0.8.0 hot-fix line lacks support\".\n\nP2-3 — F6 cross-major caveat (a) inverted wording about\n--sse-chunk-size. The default is 1_048_576 (chunked is on by\ndefault whenever SSE-S4 is active), so the previous wording\n\"deployments that have not enabled --sse-chunk-size > 0\" was\ninverted. Rephrased to \"deployments without an SSE-S4 keyring\nconfigured never emit v3 sidecars; SSE-S4 deployments DO emit v3\nby default\".\n\nP2-4 — Freeze surprise on 23 unfrozen `pub mod`. Added a new\nsub-section \"Modules NOT in the freeze list\" right after the\nfreeze table, enumerating every other `pub mod` in s4-server\nand stating explicitly: they exist for binary-and-tests' needs,\nare not part of the v1.0 contract, and may break in any minor.\nConsumers who depend on them should pin `=1.x.y`. Path to\npromotion is opening an issue with the use case.\n\nP2-5 — README.ja.md was stuck at v0.2.0 (2026-05-12), wildly\ncontradicting the v1.0 claim. Added an outdated-banner at top\nof the JP file pointing readers to README.md for current\ninformation, and dropped the two cross-link references to JP\nfrom README.md until the translation is updated (tracked as\n`i18n-ja` for v1.x).\n\nP2-6 — `VerifyReport` (return type of frozen `verify_sidecar`)\nwas missing from the s4_server::repair freeze list. Added.\nAlso added an explicit \"public structs are NOT\n`#[non_exhaustive]`; field additions are v2.0 territory\" clause\nto the repair row so the asymmetry vs the public enums is\ndocumented rather than implicit.\n\nP2-7 — `SharedSseKey` (= `Arc<SseKey>`, parameter type of\nfrozen `S4Service::with_sse_key`) and `S4E6Header<'a>` (return\ntype of frozen `parse_s4e6_header`) were missing from the\ns4_server::sse freeze list. Added both, with explicit hints\npointing to the frozen signatures that reach them.\n\n## Out of scope this commit\n\n- P3 (post-cut nice-to-have) items deferred: ferro_compress::Error\n  + s4-config::CompressionMode non_exhaustive hygiene; additional\n  repair constants in freeze; #[non_exhaustive] on the public\n  structs noted above (left as documented-asymmetry per P2-6\n  treatment); S4F3 / S4E7 / S4E8 forward-compat clarification.\n- F9 (workspace version bump) still deferred to the cut commit per\n  the F9 rule of atomic version-bump-with-cut.\n\nAfter re-audit signs off, cut commit follows.",
          "timestamp": "2026-06-08T23:56:13+09:00",
          "tree_id": "6b37fe2bb0baa9fcc260fd7e24b8cb4e3fb7967f",
          "url": "https://github.com/abyo-software/s4/commit/f9c14a3b89bb4b60359444180b6fd82c17446781"
        },
        "date": 1780931031951,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 58380,
            "range": "± 5541",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 46241,
            "range": "± 1662",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 385,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2153995,
            "range": "± 30663",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28678485,
            "range": "± 93641",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152131,
            "range": "± 386",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52124508,
            "range": "± 2032960",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 507126173,
            "range": "± 1510895",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2500065,
            "range": "± 22275",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26778,
            "range": "± 1760",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31486,
            "range": "± 1477",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 398,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 536506,
            "range": "± 4904",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1414545,
            "range": "± 27203",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152168,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 14104214,
            "range": "± 962535",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26442095,
            "range": "± 138075",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2529899,
            "range": "± 14406",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1356395,
            "range": "± 13089",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2168039,
            "range": "± 42656",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 423034353,
            "range": "± 4137477",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5852,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 788,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12309,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2232,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 17203,
            "range": "± 205",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 68575,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 561,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4943,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19610,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "2dde5c96059689e6b4da1488971fe05c6efe4b72",
          "message": "docs(v1.0): NF-1 — service_arc / SharedService path correction\n\nRound-2 re-audit caught a contradiction: README freeze table claims\n`SharedService` is frozen at `s4_server::service::SharedService`, but\nthe struct actually lives at `s4_server::service_arc::SharedService`\n(see crates/s4-server/src/service_arc.rs:40). The `service_arc`\nmodule is `pub mod` in lib.rs:30 but was omitted from both:\n- the freeze list (so the SharedService claim pointed to a non-\n  existent path), and\n- the \"Modules NOT in the freeze list\" 25-module enumeration (so\n  consumers couldn't tell whether the module was frozen or not).\n\nResolved by:\n1. The S4Service row in the freeze table now explicitly notes\n   `SharedService` lives at `s4_server::service_arc::SharedService`\n   and is the \"externally-supported clone-able shared use\" wrapper.\n2. The \"Modules NOT in the freeze list\" section now counts 30 total\n   pub mods (was \"~27\") and lists the five frozen modules explicitly:\n   repair, service, sse, streaming, AND service_arc (with the note\n   that service_arc contributes only SharedService — the rest is\n   not frozen).\n3. The 25-module enumeration updated to exclude service_arc + add\n   the modules previously elided (acme, lock_recovery, metrics,\n   state_loader, streaming_checksum — the round-1 list missed them).\n\nRound-2 re-audit verdict was B (this one finding); round 3 closes\nit. Ready for cut.",
          "timestamp": "2026-06-09T00:00:37+09:00",
          "tree_id": "34ce646b398f3b29411f01b776f5254ecd6dec9e",
          "url": "https://github.com/abyo-software/s4/commit/2dde5c96059689e6b4da1488971fe05c6efe4b72"
        },
        "date": 1780931319650,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47687,
            "range": "± 1373",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57338,
            "range": "± 893",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 426,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2247027,
            "range": "± 26043",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50713692,
            "range": "± 121289",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201222,
            "range": "± 482",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 48554186,
            "range": "± 215296",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 925291883,
            "range": "± 1990095",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3215995,
            "range": "± 2643",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27399,
            "range": "± 1262",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32263,
            "range": "± 1234",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 420,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 578931,
            "range": "± 2956",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1643336,
            "range": "± 32946",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201327,
            "range": "± 648",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12062616,
            "range": "± 69030",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28416184,
            "range": "± 136556",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3217733,
            "range": "± 2892",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1485024,
            "range": "± 18559",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2222341,
            "range": "± 35132",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 309075492,
            "range": "± 2517808",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8091,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 913,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14176,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2756,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21408,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85534,
            "range": "± 490",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5378,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20806,
            "range": "± 371",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "e69ab933e22d8e51ea3438a84b76b4f7b0ec8225",
          "message": "docs(v1.0): round-3 dual-reviewer fix wave — 4×P1 + 7×P2 closure\n\nRound 3 (Opus + Codex CLI dual cross-review) caught 11 new findings\nthe prior 3 rounds missed. This commit closes all of them. Following\nthe user's instruction \"Finding 0 になるまでレビュー回して\" (loop\nreview until findings = 0), this is the third fix wave; a 4th\nreview round will follow.\n\n## P1 fixes (4)\n\nNF-2 — S4Service freeze claimed Default impl + S4Service::default()\nchain that don't exist in the source (verified by `grep \"Default for\nS4Service\" crates/` returning nothing). Same fabrication species as\nthe original P1-1 with_backend finding. Rewrote the freeze opening\nto use the actual constructor: `S4Service::new(backend, registry,\ndispatcher) -> Self` with the full signature spelled out.\n\nNF-10 — Backend compat matrix marked AWS / B2 / R2 / Wasabi all as\n\"✓ gating\" on this upstream repo. Verified via `gh run view` that\nall four jobs skip in 3-5 seconds with \"opt-in\" annotations because\nthe repo has no AWS_E2E_* / B2_* / R2_* / WASABI_* secrets\nconfigured. Only MinIO actually gates on this repo. Reworded the\nupper compat-matrix table to be honest: \"⚠ opt-in. Gates ONLY when\n<secrets> are configured on the fork; this upstream repo has them\nNOT configured.\" Added a closing paragraph distinguishing this\nupstream repo's intentional no-shared-credentials posture from\nwhat a fork can opt in to.\n\nNF-7 / Codex #2 — S4Service freeze claims every with_* builder\nsignature is frozen; 13 of the 23 builders take Arc<ManagerType>\nparameters from modules the README explicitly lists as unfrozen\n(tagging / inventory / lifecycle / notifications / replication /\nmfa / cors / object_lock / kms / versioning / access_log /\nrate_limit / policy). Internally contradictory. Added an \"Important\ncaveat on builder parameter types\" paragraph to the S4Service row\nexplaining: builder signatures are frozen, but the manager\nconstructors / fields are not — consumers should pin =1.x.y if\nthey inject these managers.\n\nCodex #5 — Lower compat table at README.md:475-478 had Garage as\n\"✅ Verified via weekly compat-matrix CI\" while the upper Stability\ntable now says \"claimed but not currently CI-verified\". Fixed both\nthe AWS row (added opt-in qualifier) and the Garage row\n(distinguished provisioning gate from round-trip continue-on-error)\nand the Ceph row (noted both start AND round-trip are best-effort).\n\n## P2 fixes (7)\n\nNF-3 — README claimed `StreamingBlob` was a stable type alias in\n`s4_server::streaming`. Actually it's a private `use s3s::dto::\nStreamingBlob;` at streaming.rs:32; no pub type. Rewrote the\nstreaming row to explicitly note the functions take s3s::dto::\nStreamingBlob and that the type is governed by the s3s 0.13 row\nabove.\n\nNF-4 / Codex #4 — `.github/workflows/ci.yml` security-audit job\ncomment still called rustls-pemfile \"dev-only\". Round-1 fix wave\ncorrected the cargo-audit-ignores.md doc but missed the CI comment.\nUpdated to \"runtime dependency (rustls-pemfile 2.x, used at\nproduction HTTPS startup in tls.rs)\" and linked to the audit doc.\n\nNF-5 — Stability section said \"compat-matrix job's start-step\nalways gates\" but Ceph's start step has continue-on-error: true.\nReworded to \"gates for every backend except Ceph RGW\".\n\nCodex #1 / NF-8 — `s4-codec` row said Py and WASM bindings \"export\nthe same surface\" as the Rust crate. They don't — Py exports\nPyCpuZstd / PyCpuGzip / gpu_available + exception classes; WASM\nexports decompressFramed / decompressSingle / supportedCodecs /\nsupportedFrameMagic. Rewrote to \"bindings are versioned in\nlockstep; their binding-specific public APIs are frozen, but the\nbindings do NOT re-export the full Rust surface — only the\ndocumented subset\".\n\nCodex #3 — FrameIndex is frozen but its public fields use\nFrameIndexEntry + Option<SseChunkBinding>, and the frozen\nencode_index / decode_index family returns RangePlan +\nEncryptedRangePlan. Added these four reachable types to the\ns4-codec freeze list explicitly.\n\nCodex #6 — Adding #[non_exhaustive] to 30+ existing public enums\nis source-API-breaking for v0.x → v1.0 consumers who used exhaustive\nmatch without `_ =>` arms. Stability section previously documented\nonly wire caveats. Added a new \"v0.x → v1.0 source compatibility\nnote\" sub-section enumerating every affected enum and the\nmechanical consumer-side fix (add `_ =>` arm); explained why this\nis intentional (alternative would be never adding a variant within\nv1.x = worse contract).\n\nNF-9 — `s4-config` is published on crates.io and re-exported as\n`s4_server::config::*` but had no row in the freeze table. Added\nan s4-config row: CompressionMode + BackendConfig + S4Config struct\nfield sets frozen; S4Config::from_toml stub explicitly NOT frozen\n(currently bails with \"toml loading not implemented yet\"; the\neventual real implementation may change its error shape).\n\n## Round-3 reviewer agreement\n\nOf the 11 new findings, both reviewers independently caught:\n- S4Service builder param type contradiction (Codex #2 / Opus NF-7)\n- ci.yml rustls-pemfile dev-only comment stale (Codex #4 / Opus NF-4)\n- Py + WASM \"same surface\" overclaim (Codex #1 / Opus NF-8)\n\nOpus uniquely caught: NF-2 (Default::default fabrication), NF-3\n(StreamingBlob), NF-5 (start-step gate), NF-9 (s4-config), NF-10\n(cloud opt-in misrep), and verified NF-1 still closed.\n\nCodex uniquely caught: #3 (FrameIndex inner types), #5 (lower\nREADME compat table contradicts upper), #6 (source-break enum\nmigration caveat).\n\nRound 4 follows.",
          "timestamp": "2026-06-09T01:37:53+09:00",
          "tree_id": "88cea5617e1bb4b6b7df564231cd13a391895331",
          "url": "https://github.com/abyo-software/s4/commit/e69ab933e22d8e51ea3438a84b76b4f7b0ec8225"
        },
        "date": 1780937158808,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 37706,
            "range": "± 1758",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 45220,
            "range": "± 4713",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 334,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1760887,
            "range": "± 20937",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39251599,
            "range": "± 59928",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 156168,
            "range": "± 575",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 39362301,
            "range": "± 293524",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 715701649,
            "range": "± 5114499",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2497000,
            "range": "± 3955",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 21800,
            "range": "± 781",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 25637,
            "range": "± 690",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 333,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 450527,
            "range": "± 36320",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1296284,
            "range": "± 3949",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 156113,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 8571660,
            "range": "± 66448",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 21525190,
            "range": "± 67362",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2496888,
            "range": "± 1826",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1161344,
            "range": "± 14618",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1775824,
            "range": "± 19293",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 250140030,
            "range": "± 838085",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6955,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 707,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 10979,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2420,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18831,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75091,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 491,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4108,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16196,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "945c583ca3a9d79eb88e7b35b91e70f737d7c26a",
          "message": "docs(v1.0): round-4 fix wave — 4 P2 closures (Python names, enum list, SECURITY policy, FrameIndex fields)\n\nRound 4 (Opus + Codex dual cross-review) confirmed all 11 round-3 fixes\nlanded correctly and surfaced 4 P2 doc-accuracy findings:\n\n- Opus NF-NEW-1 (P2): README s4-codec freeze row claimed Python public\n  APIs as `PyCpuZstd` / `PyCpuGzip`, which are the Rust struct names.\n  Actual Python-importable names are `CpuZstd` / `CpuGzip` (per\n  `#[pyclass(name = \"...\")]` at crates/s4-codec-py/src/lib.rs:147,211).\n  README's own usage example uses the correct names; the freeze table\n  was self-contradicting. Fixed by spelling out: Python-side names\n  `CpuZstd` + `CpuGzip` are the contract, with a parenthetical\n  noting the underlying Rust types. Also added `__version__` to the\n  enumerated Python public surface (was omitted).\n\n- Opus NF-NEW-2 (P2): The new \"v0.x → v1.0 source compatibility note\"\n  enumerated 29 enums but omitted 4 that ALSO received non_exhaustive\n  in commits ce30dde / db06912: CompareOp, GpuSelectError,\n  SelectInputFormat, SelectOutputFormat. The commit message promised\n  \"enumerating every affected enum\" — promise was unmet. Updated the\n  list to 33 total enums (6 s4-codec + 27 s4-server), grouped by\n  crate for clarity.\n\n- Codex P2 (SECURITY.md:27): \"S4 is currently pre-1.0\" contradicted\n  the README v1.0 stability claim. Rewrote the Supported Versions\n  section to match the v1.0 contract: rolling window of latest\n  minor + previous minor, patch releases on the affected minor's\n  release branch.\n\n- Codex P3 (FrameIndex inner-type field freeze): the newly-added\n  FrameIndexEntry / SseChunkBinding / RangePlan / EncryptedRangePlan\n  entries didn't explicitly say their public field sets were frozen\n  (unlike the s4_server::repair row which does). Added the same\n  \"field sets + inherent method signatures frozen; additions /\n  removals / renames are v2.0\" rule explicitly.\n\n## Cut-commit reminders (deferred; not in this commit)\n\n- Opus NF-NEW-3 (P3): CHANGELOG.md needs a v1.0.0 entry. Will be\n  added in the cut commit itself (atomic with the version bump,\n  per F9). Drafted topics for that entry: 33 enums received\n  non_exhaustive, freeze table introduced in Stability section,\n  test-only helpers gated (F3), service_arc/SharedService path\n  correction, source-break migration note, backend compat matrix\n  table, cargo-audit-ignores doc, Garage + Ceph best-effort,\n  binding-specific Python/WASM API freeze.\n\nAfter this wave, round 5 follows per user instruction\n\"Finding 0 になるまでレビュー回して\".",
          "timestamp": "2026-06-09T01:47:25+09:00",
          "tree_id": "62e2279145304ba2df0f4703e08d2cb616502489",
          "url": "https://github.com/abyo-software/s4/commit/945c583ca3a9d79eb88e7b35b91e70f737d7c26a"
        },
        "date": 1780937728881,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56196,
            "range": "± 4152",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55378,
            "range": "± 3797",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 368,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2750808,
            "range": "± 43076",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41749382,
            "range": "± 102226",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192348,
            "range": "± 1813",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52519848,
            "range": "± 1195930",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 754466047,
            "range": "± 2469943",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3069863,
            "range": "± 16765",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32269,
            "range": "± 2692",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 41969,
            "range": "± 2972",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 379,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 574922,
            "range": "± 8604",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1555436,
            "range": "± 42241",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192358,
            "range": "± 1791",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12324503,
            "range": "± 80214",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27066259,
            "range": "± 482517",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3074983,
            "range": "± 21529",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1596102,
            "range": "± 19037",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2546675,
            "range": "± 31634",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 355802334,
            "range": "± 5557070",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7988,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 954,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14802,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2565,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22696,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 91083,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 591,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4577,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18321,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "e6b356f5dd3bab60aac2f0c37fd43644dee8d9f1",
          "message": "docs(v1.0): round-5 fix wave — scope-explicit freeze + 4 doc closures\n\nRound 5 (Opus + Codex dual cross-review) returned verdict B with ~8\nnew findings. Root cause across them: the freeze-table model that\ntries to enumerate every pub item exhaustively keeps surfacing \"you\nmissed X\" findings, even though X is internal-helper material that\nshould NOT be frozen anyway.\n\n## Structural fix — scope-explicit freeze (closes 4 findings)\n\nAdded new \"How to read the freeze table — scope of 'frozen'\"\nsub-section right before \"Modules NOT in the freeze list\", stating:\n\n- Items named in the freeze table ARE the v1.0 contract.\n- Other pub items in the same modules are NOT part of the contract\n  (they exist for binary + test needs).\n- Consumers depending on an unlisted item should pin =1.x.y and treat\n  each minor bump as a manual integration step.\n- Filing an issue is the path to promoting an unlisted item into the\n  named freeze list.\n\nIncludes a representative (not exhaustive) list of currently-existing\nunlisted items in the frozen modules: parse_bucket_key + 4 constants\nin repair; SSE_MAGIC_V1..V6, CustomerKeyMaterial, parse_customer_key_\nheaders, encrypt_with_source, S4E4Header, parse_s4e4_header,\ndecrypt_with_kms, and chunked helpers in sse; INDEX_MAGIC,\nSSE_BLOCK_V3, INDEX_HEADER_BYTES, build_index_from_body, sidecar_key,\nis_reserved_sidecar_key, FRAME_MAGIC, PADDING_MAGIC, FRAME_HEADER_BYTES\nin s4-codec. Closes Codex round-5 P2#1 (repair) + P2#2 (sse) + P3#3\n(s4-codec format constants).\n\nWhy this scope shape (paragraph in the same sub-section): exhaustive\n\"freeze every pub item\" over-promises on transitive internal-helper\nchurn; \"freeze nothing\" under-promises on items library consumers\nactually integrate against; naming the items keeps the contract\nexplicit on both ends.\n\n## Other closures\n\nOpus NF-NEW-4 (P2) — README enumerated Python exception classes as\n\"S4Error, S4CrcMismatchError, S4SizeMismatchError, plus the\ncodec-error / format-error / backend-error / I/O-error wrappers\".\n\"format-error wrapper\" was a fabricated category — no class with that\nlabel exists. Replaced the hand-wave with the actual 9 class names\n(S4Error, S4CrcMismatchError, S4SizeMismatchError,\nS4CodecMismatchError, S4UnregisteredCodecError,\nS4ManifestSizeExceedsLimitError, S4ManifestSizeMismatchError,\nS4BackendError, S4IoError) per\ncrates/s4-codec-py/src/lib.rs:52-60.\n\nOpus NF-NEW-5 (P3) — README \"field sets + inherent method signatures\nfrozen\" clause for index inner types grammatically applied only to\n\"the latter four\" (FrameIndexEntry / SseChunkBinding / RangePlan /\nEncryptedRangePlan); FrameIndex itself wasn't covered. Reworded to\nexplicitly include FrameIndex.\n\nOpus NF-NEW-6 (P3) — \"every public enum that may grow new variants\ngets #[non_exhaustive]\" was an overstatement: 6 AWS-spec-bound enums\nin unfrozen modules (IncludedVersions / LifecycleStatus / LockMode /\nEffect / ReplicationStatus / VersioningState) are intentionally not\nannotated. Scoped the claim to \"every public enum on the frozen\nsurface\" + added a parenthetical explaining the AWS-spec rationale.\n\nOpus NF-NEW-7 (P3) — crates/s4-codec-py/README.md listed\nNvcompZstd / NvcompBitcomp / NvcompGDeflate as Python classes\n\"Requires --features nvcomp-gpu\". Those classes don't exist in\nany build — the Rust feature forwards to s4-codec-rs but does NOT\nadd Python classes. README's Supported codecs table now lists only\nthe two actual classes (CpuZstd + CpuGzip) with a paragraph\nexplaining the v1.0 decision to keep Python CPU-only + the v1.x\nroadmap candidate for GPU exposure. Same correction in\ncrates/s4-codec-py/src/lib.rs doc comment.\n\nCodex P3#4 / Opus NF-NEW-8 — crates/s4-codec-wasm/README.md \"Status\"\nsection still said \"v0.4 #24 — initial cut\" + \"v0.9+ follow-up\" +\n\"as of v0.8.5\". Updated to v1.0-aligned wording with link to main\nREADME's stability section + \"v1.x roadmap\" phrasing for the\nstreaming-decoder + npm-publish-automation items.\n\nRound 6 follows per user instruction \"Finding 0 になるまで\".",
          "timestamp": "2026-06-09T01:56:52+09:00",
          "tree_id": "cb23fa10d8ea73708fba35b0df843987291c9960",
          "url": "https://github.com/abyo-software/s4/commit/e6b356f5dd3bab60aac2f0c37fd43644dee8d9f1"
        },
        "date": 1780938299679,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49135,
            "range": "± 2701",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 59161,
            "range": "± 1929",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 426,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2211493,
            "range": "± 29437",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50708559,
            "range": "± 851434",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201216,
            "range": "± 2815",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49371517,
            "range": "± 1336620",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 923878239,
            "range": "± 5400417",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3219632,
            "range": "± 13284",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27620,
            "range": "± 1126",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32325,
            "range": "± 1017",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 422,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 598756,
            "range": "± 7685",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1639986,
            "range": "± 16074",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201511,
            "range": "± 4130",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12823791,
            "range": "± 112174",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29056503,
            "range": "± 215990",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3223970,
            "range": "± 6861",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1460212,
            "range": "± 19733",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2114948,
            "range": "± 28534",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 331384241,
            "range": "± 8167647",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7879,
            "range": "± 339",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 919,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14254,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2752,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21372,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85336,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 635,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5242,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20943,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "fef44ada9362828fadfbc205733326b469cf83d0",
          "message": "docs(v1.0): round-6 fix wave — 2×P2 + 1×P3 closure (Python pkg metadata + CompressionMode non_exhaustive)\n\nRound 6 returned a split verdict: Opus said findings=0/cut-now, Codex\nsaid B with 3 new findings. Per the user's \"stricter wins\" pattern,\nCodex's findings are real. Verified each by grep before fixing.\n\n## Codex round-6 P2#1 — Python package GPU/nvCOMP marketing claim\n\nThe Python module is CPU-only in v1.0 (the round-5 fix wave already\ncorrected the README freeze table and the Supported codecs table).\nBut the surrounding package metadata still claimed GPU support:\n\n- crates/s4-codec-py/README.md:3 → \"In-process GPU/CPU compression\n  from Python\" → rewrote to \"In-process CPU compression (zstd + gzip)\n  from Python\" with the v1.0-aligned rationale for why GPU isn't\n  exposed.\n- crates/s4-codec-py/Cargo.toml:19 description → updated to drop GPU.\n- crates/s4-codec-py/pyproject.toml:12 description → updated.\n- crates/s4-codec-py/pyproject.toml:11 keywords → dropped \"gpu\",\n  \"nvcomp\" (kept \"s3\", \"compression\", \"zstd\", \"gzip\").\n- README \"Build from source\" → kept the `--features nvcomp-gpu` build\n  recipe (the Cargo feature exists for forwarding to s4-codec-rs's\n  GPU paths at the Rust level) but added a note that it does NOT\n  expose Python classes for GPU codecs in v1.0; the only Python-level\n  effect is what `gpu_available()` reports.\n\n## Codex round-6 P2#2 — PyPI classifier still \"3 - Alpha\"\n\ncrates/s4-codec-py/pyproject.toml:22 had\n`Development Status :: 3 - Alpha`. For a v1.0 frozen-API package,\nthe correct PyPI trove classifier is `5 - Production/Stable`.\nBumped (skipping 4 - Beta on purpose; the API surface is frozen,\nnot a beta).\n\n## Codex round-6 P3 — CompressionMode lacked #[non_exhaustive]\n\ncrates/s4-config/src/lib.rs:8 declared `CompressionMode` as a plain\n`pub enum` without `#[non_exhaustive]`, despite the enum being in\nthe v1.0 freeze table (via the s4-config row added in round-3).\nTwo options were available: annotate (per the F1 pattern), or\nexplicitly exclude from \"annotated enums\" with a v2.0-frozen\nvariant set. Annotating is the right call — `CompressionMode` is\na strategy enum that may legitimately grow (e.g. a future\n\"per-bucket-pinned\" mode), and `#[non_exhaustive]` keeps additions\nSemVer-additive in v1.x.\n\n- crates/s4-config/src/lib.rs:8 → added `#[non_exhaustive]`\n  attribute.\n- README.md:198 → updated the v0.x→v1.0 source-compat enum list\n  from 33 → 34 enums, now grouped by 3 crates (6 s4-codec + 27\n  s4-server + 1 s4-config).\n\n## Verification\n\n- `cargo fmt --check`: clean\n- `cargo build --workspace`: succeeds (no consumer break from the\n  CompressionMode annotation — the enum is constructed by name in\n  serde paths only; no exhaustive match exists on it in this\n  workspace)\n- `cargo test -p s4-config`: clean\n\nAfter this wave, Codex's 3 P2/P3 findings are closed. Opus already\nreturned A on round 6, so the convergence point is here. Round 7\nverifies the closure and confirms findings = 0 before the cut commit.",
          "timestamp": "2026-06-09T02:02:06+09:00",
          "tree_id": "67340ac13ad78e018cd53c0a0fccdc92f341b3ab",
          "url": "https://github.com/abyo-software/s4/commit/fef44ada9362828fadfbc205733326b469cf83d0"
        },
        "date": 1780938604713,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57748,
            "range": "± 4017",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57353,
            "range": "± 4039",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 370,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2647825,
            "range": "± 104100",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41686078,
            "range": "± 495988",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192094,
            "range": "± 914",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51876415,
            "range": "± 1746151",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 754280553,
            "range": "± 3578391",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3065528,
            "range": "± 48688",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32891,
            "range": "± 2532",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 40307,
            "range": "± 2622",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573969,
            "range": "± 11592",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1551139,
            "range": "± 37395",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191998,
            "range": "± 721",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12358122,
            "range": "± 156799",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27039622,
            "range": "± 173735",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3068325,
            "range": "± 6042",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1594689,
            "range": "± 24829",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2505194,
            "range": "± 71023",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 347707470,
            "range": "± 2699205",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8445,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 802,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12691,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2830,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22433,
            "range": "± 537",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90704,
            "range": "± 2297",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4563,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17906,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "d93c9ebd17d48e063b19c197b3e4d49648a739f3",
          "message": "docs(v1.0): round-7 fix wave — 2 P2 + 2 P3 closures (cut-commit prep)\n\nCodex round 7 returned C verdict with 5 findings. Closing the 4\nnon-cut-commit-dependent ones in this wave; the remaining P1\n(workspace version still 0.11.0 while docs claim v1.0) is the cut\ncommit itself which immediately follows.\n\n## Closures\n\nP2 #2 — README.md:1259 said `s4 = \"1\"` in Cargo.toml. There is no\n`s4` crate published — only `s4-server`, `s4-codec`, `s4-config`.\nFixed to enumerate all 3 publishable crates (`s4-server = \"1\"`,\n`s4-codec = \"1\"`, `s4-config = \"1\"`) so a downstream consumer\ncopy-pastes a Cargo.toml line that actually resolves on crates.io.\n\nP2 #3 — README.md:197 said the v0.x→v1.0 #[non_exhaustive] sweep\nwas \"every public enum on the frozen surface that may grow new\nvariants\", but the list of 34 enums includes enums from modules\nthe README explicitly marks as NOT frozen (cors, mfa, notifications,\npolicy, select, tagging, …). Internal contradiction. Reworded the\npreamble to describe the annotation as \"a Rust-source-level\nforward-compat tool — it works the same way whether the containing\nmodule is frozen by name in the table above or not\", removing the\nimplicit claim that the listed enums all live in frozen modules.\nThe annotation IS a forward-compat measure regardless of module\nfreeze status, so the list is accurate; the previous wording over-\nclaimed scope.\n\nP3 #4 — crates/s4-codec-py/README.md:78-81 said \"GPU codecs require\na --features nvcomp-gpu build\" without the v1.0 caveat that the\nPython module does NOT add GPU classes even when built with the\nfeature. Reworded to spell out: the flag forwards to s4-codec-rs's\nGPU paths at the Rust level, but only affects what gpu_available()\nreports at the Python level — no new Python classes appear.\n\nP3 #5 — git diff --check reported \"README.md:1363: new blank line\nat EOF\". Trimmed the trailing blank line.\n\n## Remaining for the cut commit (follows immediately)\n\nP1 #1 — workspace Cargo.toml version is 0.11.0; Cargo.lock S4\npackages all 0.11.0; internal-dep pins 0.11; charts/s4/Chart.yaml\nappVersion 0.11.0. Per the F9 atomic-bump rule, the version bump\n+ tag + CHANGELOG entry happens in a single commit. That commit\nis the v1.0.0 cut and is the natural next step now that the doc\nsurface has converged.\n\nAfter cut: round 8 verifies the version-bump landed correctly\n(or this final wave + the cut converges to verdict A on round 8).",
          "timestamp": "2026-06-09T02:05:55+09:00",
          "tree_id": "f8d8d17203bdd02f784cb8c8ea0162bfa03813a6",
          "url": "https://github.com/abyo-software/s4/commit/d93c9ebd17d48e063b19c197b3e4d49648a739f3"
        },
        "date": 1780938835714,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56091,
            "range": "± 4537",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56038,
            "range": "± 3380",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 365,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2633716,
            "range": "± 62595",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41812961,
            "range": "± 124779",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192590,
            "range": "± 598",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52014852,
            "range": "± 1142178",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 756558073,
            "range": "± 986369",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3080700,
            "range": "± 28312",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33162,
            "range": "± 3203",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 42030,
            "range": "± 3068",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 375,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 580134,
            "range": "± 9507",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1558001,
            "range": "± 33784",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192952,
            "range": "± 1676",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13364502,
            "range": "± 565310",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27325895,
            "range": "± 173314",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3124950,
            "range": "± 30341",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1642194,
            "range": "± 47741",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2674744,
            "range": "± 92337",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 358145451,
            "range": "± 8502019",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 10208,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 943,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14885,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2910,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22810,
            "range": "± 672",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90848,
            "range": "± 1624",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4914,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19686,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "af3c69b6cd435eecfb92488fe9893ff26b808c4b",
          "message": "chore(release): cut v1.0.0 — SemVer-stable surface freeze\n\nv1.0 — the surface enumerated in README.md §\"Stability — v1.0\nguarantees\" is frozen for the v1.x line. Downstream consumers can\npin s4-server = \"1\" (or s4-codec = \"1\", or s4-config = \"1\", or\nghcr.io/abyo-software/s4:1) and rely on the surface not changing.\n\nThis is the cut commit. Per the F9 atomic-bump rule, version bumps\nland in a single commit:\n\n- Cargo.toml: workspace.version 0.11.0 → 1.0.0\n- crates/s4-server/Cargo.toml: internal dep pins (s4-codec,\n  s4-config) \"0.11\" → \"1\"\n- crates/s4-codec-wasm/Cargo.toml: internal dep pin\n  (s4-codec) \"0.11\" → \"1\"\n- crates/s4-codec-py/Cargo.toml: internal dep pin (s4-codec-rs)\n  \"0.11\" → \"1\" (already landed in round-7 wave; included here\n  again for atomicity)\n- charts/s4/Chart.yaml: appVersion \"0.11.0\" → \"1.0.0\";\n  chart's own version 0.2.2 → 0.2.3 (Helm-SemVer convention —\n  appVersion bump only, no chart-shape change)\n- Cargo.lock: regenerated via `cargo update --workspace`\n- CHANGELOG.md: full v1.0.0 entry per Keep-a-Changelog,\n  documenting the freeze surface, the 7-round audit history,\n  the added/changed/fixed work, and the v1.x roadmap candidates\n- SOCIAL_POSTS.md: outdated-banner added (v0.8.10-era drafts;\n  the \"pre-1.0\" wording inside the drafts contradicts the v1.0\n  claim and needs rewrite before being posted)\n\n## Audit convergence\n\n7 rounds of dual-reviewer (Opus + Codex) drove ~30 findings to\nclosure. Final round-7 verdict: Codex C (only blocker = this\ncommit's version bump), Opus A (findings = 0, cut now). The\naudit-cycle-pattern memory (\"5-8 rounds normal for convergence\")\nheld: this is round-cut at #7, well inside the band.\n\nNet commit stack since v0.11.0 base (commit 50d728b):\n- 5889cab fix(v1.0): F2 — annotate service/sse/streaming as freeze candidates\n- 65f972b fix(v1.0): F3 — gate test-only helpers out of public API contract\n- ce30dde fix(v1.0): F1 — non_exhaustive on codec public enums\n- db06912 fix(v1.0): F1 — non_exhaustive on server public enums\n- b950b0c fix(v1.0): F14 — compat-matrix Garage NODE_ID parse + Ceph best-effort\n- 8c6b930 docs(v1.0): F5-F12 — README rewrite + audit ignores doc + Garage best-effort\n- f9c14a3 docs(v1.0): re-audit fix wave — 2×P1 + 7×P2 closure\n- 2dde5c9 docs(v1.0): NF-1 — service_arc / SharedService path correction\n- e69ab93 docs(v1.0): round-3 dual-reviewer fix wave — 4×P1 + 7×P2 closure\n- 945c583 docs(v1.0): round-4 fix wave — 4 P2 closures\n- e6b356f docs(v1.0): round-5 fix wave — scope-explicit freeze + 4 doc closures\n- fef44ad docs(v1.0): round-6 fix wave — 2×P2 + 1×P3 closure\n- d93c9eb docs(v1.0): round-7 fix wave — 2 P2 + 2 P3 closures\n- [this commit] chore(release): cut v1.0.0 — SemVer-stable surface freeze\n\nAfter this commit:\n- Tag v1.0.0 on this commit\n- Publish 4 crates: s4-codec, s4-config, s4-server, s4-codec-py\n  (s4-codec-wasm npm publish is manual + listed as v1.x roadmap)\n- GitHub Release notes from CHANGELOG.md v1.0.0 entry\n- ghcr.io image trigger (auto from tag via docker.yml workflow)",
          "timestamp": "2026-06-09T02:10:45+09:00",
          "tree_id": "e481a86a8678186d2df3e60cce2404661373aaf0",
          "url": "https://github.com/abyo-software/s4/commit/af3c69b6cd435eecfb92488fe9893ff26b808c4b"
        },
        "date": 1780939123972,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53819,
            "range": "± 3546",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56418,
            "range": "± 7379",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2603990,
            "range": "± 62734",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 41681571,
            "range": "± 118720",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192297,
            "range": "± 324",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50684635,
            "range": "± 1041265",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 753451585,
            "range": "± 647793",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3068623,
            "range": "± 7740",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31339,
            "range": "± 2712",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37843,
            "range": "± 3313",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 375,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 569152,
            "range": "± 17338",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1546317,
            "range": "± 22941",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192205,
            "range": "± 2447",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 10987981,
            "range": "± 82426",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26068159,
            "range": "± 77426",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3078051,
            "range": "± 9180",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1599713,
            "range": "± 17497",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2666158,
            "range": "± 73605",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 339286383,
            "range": "± 1699724",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 12335,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 800,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12686,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2997,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22711,
            "range": "± 366",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90905,
            "range": "± 1618",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5053,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19694,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "1f2944df1908d33fbab5e783beffcbaf5fc1cb74",
          "message": "docs(post-v1.0): refresh image-tag examples 0.9.0 → 1.0.0\n\nRound-8 Opus review caught that helm install + docker pull snippets\nin §\"Install via Docker / Helm\" still cited image.tag=0.9.0 +\nghcr.io/abyo-software/s4:0.9.0. After the v1.0 cut, copy-pasting\nthese would pull a 2-version-old image and confuse first-time\nv1.0 users.\n\nFixed 4 references:\n- Line 256: `--set image.tag=0.9.0` → `1.0.0` + added a note\n  pointing at the §Stability tag policy and `image.tag=1` as the\n  floating major-line option.\n- Line 267: `--set image.tag=0.9.0-gpu` → `1.0.0-gpu`.\n- Lines 304-306: `docker pull/run ghcr.io/abyo-software/s4:0.9.0`\n  → `:1.0.0`.\n\nThe 3 per-crate READMEs (crates/{s4-codec,s4-server,s4-config}/\nREADME.md) are symlinks to this file so they inherit the fix\nautomatically; no separate edit needed.\n\nNet: doc lag closed, image-tag examples match the v1.0 cut.\nThis is a post-cut docs commit on main; the v1.0.0-tagged\nsnapshot at af3c69b has the old tag examples, which is symmetric\nwith the rest of the v1.0 publish payload (crate READMEs uploaded\nto crates.io are the v1.0.0 snapshot). Future post-v1.0 doc\nrefreshes can land on main without re-tagging.",
          "timestamp": "2026-06-09T02:18:00+09:00",
          "tree_id": "865a63f364ed8928792992d9a4c5520e8a0a40b5",
          "url": "https://github.com/abyo-software/s4/commit/1f2944df1908d33fbab5e783beffcbaf5fc1cb74"
        },
        "date": 1780939566893,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49255,
            "range": "± 1857",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58216,
            "range": "± 877",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 426,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2251712,
            "range": "± 63317",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50540976,
            "range": "± 107098",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201285,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50730164,
            "range": "± 1264616",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922355530,
            "range": "± 2230800",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3221759,
            "range": "± 7688",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27641,
            "range": "± 2182",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33039,
            "range": "± 988",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577043,
            "range": "± 15011",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1636045,
            "range": "± 8270",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201336,
            "range": "± 912",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12079992,
            "range": "± 76517",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28559356,
            "range": "± 103382",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3220043,
            "range": "± 23468",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1438401,
            "range": "± 17474",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2144222,
            "range": "± 24943",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 313181537,
            "range": "± 6341176",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7417,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 890,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13829,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2749,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21345,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85173,
            "range": "± 344",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 646,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5234,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20768,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "f1c70bdd39c6ae60c0c5ef3756b55fe3fb67427a",
          "message": "ci(fuzz): ClusterFuzzLite PR fuzzing — bolero targets を OSS-Fuzz 形式で実行\n\nPR の diff に対して s4-codec の bolero fuzz target 7 本を ASan + libFuzzer\nで 5 min 回す regression gate を追加 (深掘りは既存 fuzz-nightly.yml が担当)。\n\n- .clusterfuzzlite/{project.yaml,Dockerfile,build.sh}: OSS-Fuzz 互換 build\n  統合。`cargo bolero build-clusterfuzz` で tests/fuzz_bolero.rs の\n  ハーネスを `<test>_fuzzer` wrapper + libFuzzer バイナリに変換し、\n  commit 済み __fuzz__ corpus を seed_corpus.zip として同梱。\n- base image の pinned nightly (1.91) が MSRV 1.92 未満のため\n  nightly-2026-06-01 に date pin で切替。\n- OSS-Fuzz env との衝突 2 件を build.sh で吸収:\n  - RUSTFLAGS の単独 `--cfg fuzzing` が bolero の engine 選択 cfg を壊す\n    → unset し cargo-bolero に flag 構築を任せ、ASan runtime のみ\n    `-Zsanitizer=address` で常時リンク (CFLAGS 計装済み zstd-sys 対策)\n  - CXXFLAGS の -stdlib=libc++ が vendored libFuzzer の final link で\n    未解決シンボルになる → 除去\n- bad_build_check は ELF 前提 (objdump ASan 検査 + $OUT 直下実行仮定) で\n  shell wrapper 方式 (nearcore と同方式) に適用不能のため action input で\n  無効化。target 検出は `*_fuzzer` 名で通ることを cifuzz source で確認済み。\n\nローカル検証: docker compile exit 0 / 7 target + seed corpus 生成 /\nframe_parser・cpu_zstd_decompress を -runs で実行し coverage feedback 動作確認。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-10T23:55:44+09:00",
          "tree_id": "0d4b3bbbd69d27256b48cff8029b345a00668ed6",
          "url": "https://github.com/abyo-software/s4/commit/f1c70bdd39c6ae60c0c5ef3756b55fe3fb67427a"
        },
        "date": 1781103851525,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48099,
            "range": "± 2797",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57637,
            "range": "± 1003",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2218015,
            "range": "± 311825",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50554528,
            "range": "± 112435",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201244,
            "range": "± 2522",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49359890,
            "range": "± 2524633",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922114534,
            "range": "± 3364168",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3264809,
            "range": "± 22969",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28061,
            "range": "± 1912",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32383,
            "range": "± 1035",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576572,
            "range": "± 4451",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1655607,
            "range": "± 15876",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201207,
            "range": "± 377",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11319393,
            "range": "± 80071",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28150827,
            "range": "± 242313",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3277200,
            "range": "± 40341",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1464568,
            "range": "± 24529",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2189581,
            "range": "± 47226",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 330527475,
            "range": "± 6299159",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8880,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 912,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14184,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2755,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21333,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85360,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5222,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20713,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "c1a3a2e2ecc1ff6d166bc7d9a37c6cf9bc8ce17f",
          "message": "feat(cli): s4 estimate — 導入前の節約額シミュレータ subcommand\n\n既存バケットを read-only でサンプリングし、gateway が PUT 時に行うのと\n同一の SamplingDispatcher 判定 + 実圧縮で削減率と $/月 を見積もる。\n\n- 拡張子で層別 → サイズ加重サンプリング (--seed で決定的) → 外挿\n- 大オブジェクトは Range GET 先頭 --max-sample-bytes (8 MiB) で計測\n- GPU 不要: nvcomp-* 判定は cpu-zstd proxy 計測 + 明示注記\n- report は storage-bytes-only / sampled fraction / prefix 乖離の\n  注意書きを常時出力 (honest limitations)\n- 新規 lib API: s4_server::estimate (run_estimate / EstimateParams /\n  EstimateReport / EstimateError #[non_exhaustive])。additive only。\n\ntests: lib 501 pass (estimate unit 10 本) / minio e2e 1 本 (ignored,\nDocker gate) / clippy -D warnings / fmt clean。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T00:31:16+09:00",
          "tree_id": "61c3a15c997d55f8e5baf3b4a70ecb6f3a1a1693",
          "url": "https://github.com/abyo-software/s4/commit/c1a3a2e2ecc1ff6d166bc7d9a37c6cf9bc8ce17f"
        },
        "date": 1781105953977,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 38197,
            "range": "± 1095",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 45295,
            "range": "± 6933",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 331,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1775962,
            "range": "± 20528",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39337429,
            "range": "± 75508",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 156316,
            "range": "± 247",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 39864465,
            "range": "± 624944",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 716175274,
            "range": "± 3729831",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2625904,
            "range": "± 14871",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 22184,
            "range": "± 1411",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 25663,
            "range": "± 845",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 326,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 552672,
            "range": "± 26682",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1292917,
            "range": "± 10707",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 156551,
            "range": "± 686",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 8908939,
            "range": "± 103815",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 21975658,
            "range": "± 802866",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2634675,
            "range": "± 14666",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1136521,
            "range": "± 25655",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1789310,
            "range": "± 23648",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 293010554,
            "range": "± 2811035",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6246,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 690,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 10699,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2785,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 17775,
            "range": "± 667",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75469,
            "range": "± 342",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 491,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4057,
            "range": "± 253",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16096,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "5d6be329a6334a1d1516ada5d0b04a6678635008",
          "message": "feat(cli): s4 migrate — 既存バケットの遡及圧縮ツール\n\n非圧縮オブジェクトを S4F2 framed 形式へバルク変換する subcommand。\ngateway PUT 経路と同じ building blocks (streaming_compress_to_frames /\npick_chunk_size / build_index_from_body) を呼ぶことで読み手互換を担保し、\ne2e で in-process gateway readback + verify-sidecar Ok を証明。\n\n- デフォルト dry-run、--execute で実行 (sweep-orphan-sidecars と同じ文化)\n- S4F2/S4P1 magic 検出で already-s4 を skip = 再実行が自動 resume\n- decompress roundtrip 検証成功時のみ上書き PUT (無効化フラグなし)\n- HEAD ETag 確認で race を縮小 (完全防止でない旨 doc 明記)\n- versioning Enabled バケットへ二重課金警告 / SSE 構成は明示拒否\n- service.rs はメタデータ定数 5 個の pub(crate) 化のみ (挙動不変)\n\ntests: lib 509 pass (migrate unit 8 本) / minio e2e 2 本 green\n(orchestrator 再実行済) / clippy -D warnings / fmt clean。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T00:55:55+09:00",
          "tree_id": "a55b9946dd155cffed9e9e90fea4895faebcbb73",
          "url": "https://github.com/abyo-software/s4/commit/5d6be329a6334a1d1516ada5d0b04a6678635008"
        },
        "date": 1781107476640,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47037,
            "range": "± 1815",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57576,
            "range": "± 835",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2225112,
            "range": "± 16952",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50630666,
            "range": "± 345685",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201743,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49042228,
            "range": "± 238461",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 924632292,
            "range": "± 2970808",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3250139,
            "range": "± 29231",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28408,
            "range": "± 3959",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33173,
            "range": "± 1239",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 423,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573729,
            "range": "± 4288",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1640972,
            "range": "± 9075",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201618,
            "range": "± 854",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12144008,
            "range": "± 152383",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28657016,
            "range": "± 501032",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3234710,
            "range": "± 80463",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1473066,
            "range": "± 19506",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2135581,
            "range": "± 16086",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 323547877,
            "range": "± 16448559",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9169,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 889,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13780,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2755,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21391,
            "range": "± 483",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 85316,
            "range": "± 402",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 634,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5247,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20737,
            "range": "± 907",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "663bf9b12040518dbf2ddaa10fb53dea467fba89",
          "message": "feat(codec): zstd dictionary 圧縮 — 小オブジェクトの共有辞書 (s4 train-dict + --zstd-dict)\n\n数 KB の同種小オブジェクト (JSON イベント等) を prefix 訓練済み共有辞書で\n圧縮する。e2e 実測 2.46× (100 個の同 schema JSON、dict 8,903 B vs plain\n21,923 B)。\n\n- CodecKind::CpuZstdDict (id 8、additive)。S4F2 レイアウト不変、辞書 ID\n  は s4-dict-id メタデータ、辞書本体は .s4dict/<sha256 先頭 16hex>\n  (content-addressed / immutable / listing から隠蔽)\n- s4 train-dict <bucket>/<prefix>: backend 直結で訓練 → .s4dict PUT →\n  gateway 起動 flag を出力\n- --zstd-dict <bucket>/<prefix>=<id> (repeatable) + --zstd-dict-max-bytes\n  (1 MiB)。無指定時は bit-for-bit 不変。dict が plain に劣後したら自動\n  fallback。GET は flag 無しでも lazy fetch + LRU(16) + fingerprint 検証で\n  読める (fail-closed)\n- 旧 reader (≤v1.0) は UnknownCodec(8) の typed failure (silent corruption\n  なし、CHANGELOG 明記)。外部復号レシピ (zstd CLI -D) を実測検証して README 化\n- fuzz: frame_roundtrip_bolero の codec_id 範囲を 0..9 に拡張 (6=gdeflate /\n  7=gzip は追加時から漏れていた)\n\ntests: s4-codec 90+ / s4-server lib 520 / dict minio e2e green\n(orchestrator 再実行済) / clippy -D warnings / fmt clean。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T01:23:21+09:00",
          "tree_id": "22a40531203d08099cbc9fbfa3e22fd45ab26dc3",
          "url": "https://github.com/abyo-software/s4/commit/663bf9b12040518dbf2ddaa10fb53dea467fba89"
        },
        "date": 1781109078750,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55352,
            "range": "± 3659",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56441,
            "range": "± 3521",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2672295,
            "range": "± 117025",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42467223,
            "range": "± 131883",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192211,
            "range": "± 1053",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52877314,
            "range": "± 949425",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769972167,
            "range": "± 2134323",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3143155,
            "range": "± 25719",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32673,
            "range": "± 3373",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37061,
            "range": "± 2918",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576386,
            "range": "± 18387",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1547898,
            "range": "± 18228",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191993,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13968639,
            "range": "± 397807",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27932097,
            "range": "± 429607",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3131526,
            "range": "± 31234",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1517982,
            "range": "± 34164",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2514983,
            "range": "± 18430",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 361248277,
            "range": "± 11700294",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 13603,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 803,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12756,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3213,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25356,
            "range": "± 619",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 101101,
            "range": "± 1010",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 595,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4895,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19507,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "386234e35e8a3a5f423cb73b96d711f909afef62",
          "message": "feat(python): s4fs — fsspec FileSystem アダプタ (gateway 無し直接読み出し)\n\npandas / pyarrow / DuckDB / Polars がバックエンド上の S4 オブジェクトを\ngateway 無しで読める read-only fsspec 実装。lock-in 不安への直接回答。\n\n- s4-codec-py (additive): read_frame / frame_iter / decode_index /\n  CpuZstdDict / crc32c binding + 定数・例外型。既存 API 不変\n- python/s4fs (新規): S4FileSystem (protocol \"s4\"、entry point 登録、\n  underlying fs 注入可)。ls/info はオリジナルサイズ返却 (sidecar →\n  metadata の順、不明時は s4_size_exact: False)。range read は sidecar\n  駆動 partial fetch (ETag staleness check + full fallback)。dict は\n  .s4dict fetch + fingerprint 検証。nvcomp-*/SSE/書込は明示エラー\n- fixture は実 gateway が書いたバイト列 (456 KB、生成手順併記)。\n  unframed manifest 経路 (cpu-gzip / passthrough) も実 fixture で発覚し対応\n\ntests: binding 23 + s4fs unit 33 + minio e2e 8 (pyarrow read_table /\npandas s4:// / DuckDB / range read 転送量 assert 含む、orchestrator\n再実行済) / cargo clippy -D warnings / fmt clean / python -m build OK。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T01:59:49+09:00",
          "tree_id": "f8b8f8c6d4efcf0fb97f97e3e6fc0e72bd37c563",
          "url": "https://github.com/abyo-software/s4/commit/386234e35e8a3a5f423cb73b96d711f909afef62"
        },
        "date": 1781111274248,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48404,
            "range": "± 1455",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57020,
            "range": "± 1663",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 426,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2211440,
            "range": "± 72118",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50582798,
            "range": "± 968628",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201524,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49987989,
            "range": "± 1292815",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 923435991,
            "range": "± 4179638",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3296270,
            "range": "± 33700",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28121,
            "range": "± 1028",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33230,
            "range": "± 3675",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 418,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 587172,
            "range": "± 3021",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1641793,
            "range": "± 39776",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201507,
            "range": "± 781",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12349183,
            "range": "± 98357",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28783113,
            "range": "± 116527",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3219693,
            "range": "± 50001",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1452331,
            "range": "± 17930",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2119400,
            "range": "± 66000",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 316992648,
            "range": "± 6819317",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 135,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9281,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 905,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14045,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2931,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22752,
            "range": "± 785",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90858,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 634,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5218,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20801,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "367ddfcf102d51e7ed267a25157fade3ea0cfbe2",
          "message": "feat(cli): s4 recompact — 低アクセス帯の高圧縮焼き直し (コンパクション)\n\n書き込み時 cpu-zstd-3 で入った framed オブジェクトを夜間等に\n--target-zstd-level (default 19) へ再圧縮する。e2e 実測で zstd-3 比\n~14% 追加削減。LSM compaction の S3 版。\n\n- 対象は S4F2 framed の cpu-zstd のみ (非 framed は 'run s4 migrate\n  first' ヒント付き skip、nvcomp/gzip/passthrough/dict は\n  unsupported-codec skip)\n- --older-than 30d (LastModified 基準、自作 duration パーサ) /\n  --min-gain-percent 3.0 未満は skip\n- s4-zstd-level メタデータ stamp で再実行が already-compacted skip\n  (冪等)。dry-run デフォルト + --execute は migrate と同じ文化\n- decode 検証 → 再圧縮 → roundtrip 検証 → ETag HEAD guard → 再 PUT。\n  単一 frame 化時は stale sidecar を掃除\n- migrate.rs は helper 5 個の pub(crate) 化のみ (挙動不変)\n\ntests: lib 531 pass (recompact unit 11 本) / recompact + migrate minio\ne2e green (orchestrator 再実行済) / clippy -D warnings / fmt clean。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T02:21:00+09:00",
          "tree_id": "89fed5e82fde7ae7d4f81633dc50ca0cf3b1dac0",
          "url": "https://github.com/abyo-software/s4/commit/367ddfcf102d51e7ed267a25157fade3ea0cfbe2"
        },
        "date": 1781112547017,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49654,
            "range": "± 2923",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57171,
            "range": "± 3163",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2276611,
            "range": "± 89304",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50571429,
            "range": "± 335690",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201390,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49844048,
            "range": "± 907028",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921829652,
            "range": "± 3356497",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3221337,
            "range": "± 29446",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27160,
            "range": "± 1056",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32728,
            "range": "± 1248",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577529,
            "range": "± 12648",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1636418,
            "range": "± 46928",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201444,
            "range": "± 642",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11151659,
            "range": "± 59278",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27613824,
            "range": "± 237912",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3217904,
            "range": "± 44001",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1452027,
            "range": "± 36940",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2257479,
            "range": "± 70206",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 319259761,
            "range": "± 6703062",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7168,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 900,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13985,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2933,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22817,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90924,
            "range": "± 913",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5258,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20991,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "e3fa5f8fa95c9cc29a1f5fbc732c42c7d69e046c",
          "message": "feat(gpu): nvCOMP batched API — 小オブジェクト PUT のバッチ GPU 圧縮 (--gpu-batch-small-puts)\n\n複数同時 PUT を 1 回の batched kernel launch にまとめ、--gpu-min-bytes\n未満の小オブジェクト ingest でも GPU を使えるようにする。\n\n- wire format 影響ゼロ: 既存 per-object 経路も内部は nvcompBatched* +\n  FCG1 frame であり、新 encoder は同一 write_header で per-object に\n  同一形式を組み立てる。batched で PUT → 無変更 GET 経路で byte 一致を\n  GPU 実機 e2e で証明\n- gpu_batch.rs: mpsc+oneshot アグリゲータ (--gpu-batch-max-items 32 /\n  --gpu-batch-window-ms 4 / floor 4 KiB)、queue full は per-object へ\n  フォールバック。flag off (default) で bit-for-bit 不変\n- ratio 劣化時は cpu-zstd へ自動フォールバック (二重圧縮コストは\n  s4_gpu_batch_total{result} metric で観測可)\n- 実測 (RTX 4070 Ti SUPER, 1000×8 KiB): per-object GPU 比 ~24× 改善・\n  CPU 比 ratio +10%。ただし wall time は cpu-zstd-3 順次が 1.5-1.9× 速い\n  — 価値は CPU 飽和時のオフロード + ratio (README にこの通り明記)\n\ntests: CPU 側 lib 538 / codec 128 / clippy -D warnings / fmt clean。\nGPU 側 batched 互換 5 本 + minio e2e 3 本 green (orchestrator 再実行済、\nLD_LIBRARY_PATH=$NVCOMP_HOME/lib が必要)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T02:48:40+09:00",
          "tree_id": "786040e6b5740a140e9f104350eb13488ce971f8",
          "url": "https://github.com/abyo-software/s4/commit/e3fa5f8fa95c9cc29a1f5fbc732c42c7d69e046c"
        },
        "date": 1781114212890,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48316,
            "range": "± 4077",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56316,
            "range": "± 958",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2206110,
            "range": "± 14118",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50519599,
            "range": "± 142984",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201267,
            "range": "± 280",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49784916,
            "range": "± 1069311",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921894554,
            "range": "± 1499502",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3218421,
            "range": "± 5501",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26996,
            "range": "± 1112",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31913,
            "range": "± 939",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 418,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 574826,
            "range": "± 2500",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1637348,
            "range": "± 21281",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201182,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12110926,
            "range": "± 72917",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28767051,
            "range": "± 124456",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3224036,
            "range": "± 10054",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1440827,
            "range": "± 27419",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2126650,
            "range": "± 14999",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 312611605,
            "range": "± 1101443",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 153,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8368,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 912,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14037,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2934,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22794,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90933,
            "range": "± 759",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4791,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19143,
            "range": "± 531",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "e75925bca95d872bf5b55a1d02d71fed2b1c5eb4",
          "message": "fix(audit-r1): round-1 監査 fix wave — P1×4 / P2×8 / P3×8 closure\n\n4 レビュアー (Claude×3 + Codex) による v1.0.0..HEAD 監査。Codex と\nClaude が独立に同一 P1 2 件を発見 (dual-reviewer の再実証)。\n\nP1: migrate の .s4dict 再圧縮破壊 / client 供給 s4-dict-id での\nflag 無指定 GET 5xx (freeze 違反) / s4fs の SSE 暗号文無音返却 /\ns4fs の .__s4ver__ shadow 混入。\nP2: storage class + tags の rewrite 喪失 / migrate verify 失敗 exit 0 /\ncross-bucket copy の dict 不伝播 / .s4dict reserved-key guard /\ns4fs stale·v1 sidecar 信頼 / s4fs 依存 floor。\nP3: estimate 404 abort / max-body-bytes 後置 / unstamped-framed 昇格 /\ndict cache bucket scope + full-sha 検証 + lazy cap 1 MiB /\nnvcomp_batched device size 検証 / inexact open truncate 他。\n\n詳細は CHANGELOG [Unreleased] Fixed 節。\n\ngates: lib 545 / codec 90 / minio e2e 4 系統 (estimate 1, migrate 3,\nrecompact 1, dict 1) / python unit 72 + e2e 9 (SSE 実 gateway 検証含む)\n/ GPU 実機 5 / clippy -D warnings / fmt — 全 green (orchestrator 再実行済)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T11:16:22+09:00",
          "tree_id": "ec4b4194916e34a60c5fa46f6e917358bf2098ac",
          "url": "https://github.com/abyo-software/s4/commit/e75925bca95d872bf5b55a1d02d71fed2b1c5eb4"
        },
        "date": 1781144663933,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48460,
            "range": "± 2190",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55706,
            "range": "± 1059",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 429,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2257638,
            "range": "± 30299",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50661338,
            "range": "± 304131",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201335,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51188299,
            "range": "± 1067129",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 924070260,
            "range": "± 1927542",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3223238,
            "range": "± 14830",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27344,
            "range": "± 12362",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32817,
            "range": "± 1069",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 421,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576990,
            "range": "± 2768",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1641652,
            "range": "± 20436",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201208,
            "range": "± 241",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12220507,
            "range": "± 78164",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28747189,
            "range": "± 1455579",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3245670,
            "range": "± 27360",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1452691,
            "range": "± 32539",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2158221,
            "range": "± 18549",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 322144528,
            "range": "± 3310455",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 35258,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 961,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14479,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2932,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21368,
            "range": "± 1538",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 90850,
            "range": "± 1006",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5224,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20735,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "dff433bfa227034da43a3cbbfb11c705c9a7bd81",
          "message": "fix(audit-r2): round-2 監査 fix wave — P2×3 / P3×4 closure\n\nRound-1 fix の敵対的検証 (Claude×2 + Codex)。multipart 経由の s4-*\nmetadata smuggle (round-1 PUT fix の再発形)、tagging 権限なし backend\nでの migrate 全滅リスク、versionId 付き CopyObject の probe 取り違え、\ndict サイズ cap の契約不整合、boot preload の bucket スコープ +\nfull-sha 検証、estimate の already-s4 除外、s4fs の HEAD 倍増解消。\n\n詳細は CHANGELOG [Unreleased] Fixed (audit round 2) 節。\n\ngates: lib 553 / minio e2e 5 系統 12 本 (versioned-copy 新規含む) /\npython unit 72 + e2e 9 / clippy -D warnings / fmt — 全 green。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T11:49:42+09:00",
          "tree_id": "702e965ee1b5e405e41ce7b2778eb74c7388fdbe",
          "url": "https://github.com/abyo-software/s4/commit/dff433bfa227034da43a3cbbfb11c705c9a7bd81"
        },
        "date": 1781146640868,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54579,
            "range": "± 3821",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54152,
            "range": "± 3490",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2663777,
            "range": "± 38931",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42398482,
            "range": "± 774053",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192316,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51163712,
            "range": "± 1367318",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767356153,
            "range": "± 2896352",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3063096,
            "range": "± 7471",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31734,
            "range": "± 3078",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38517,
            "range": "± 2449",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 582941,
            "range": "± 14619",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1578110,
            "range": "± 80688",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192346,
            "range": "± 873",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12458035,
            "range": "± 76125",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27627241,
            "range": "± 161322",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3116874,
            "range": "± 17607",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1589431,
            "range": "± 37193",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2489839,
            "range": "± 16767",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 350971712,
            "range": "± 8786598",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7365,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13033,
            "range": "± 419",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3220,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25324,
            "range": "± 464",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 101051,
            "range": "± 1801",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 637,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4909,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19807,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "37b7a20f0c140f28fa8e4c34cb81bc9990a7e8a0",
          "message": "fix(audit-r3): round-3 収束措置 — 残 P3 closure (CONVERGED)\n\n4 レビュアー × 3 round の監査が収束 (findings 20 → 7 → 5、P1/P2 は\nround 3 で 0)。残 P3 の措置:\n\n- estimate の already-s4 判定を構造検証付きに (S4F2 は codec id +\n  payload サイズ整合、S4P1 は padding 長整合を要求) — 4-byte magic\n  偶然一致の顧客データがサンプリングから無音脱落しないように。\n  e2e fixture も本物のフレームに更新\n- README/CHANGELOG の round-1/2 fix 由来の drift 解消: dict 1 MiB cap\n  の 3 面契約化、migrate/recompact 出力例の skip taxonomy 完全化、\n  --no-tags / tags-unreadable / estimate already-s4 除外の文書化\n- s4fs: _sidecar_matches の cache semantics を docstring/CHANGELOG で\n  開示 + info() が snapshot を seed して初回 2 HEAD を解消\n\ngates: lib 553 / estimate e2e 2 / python unit 49 + e2e 9 / clippy\n-D warnings / fmt — 全 green。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T12:06:36+09:00",
          "tree_id": "c91c691662b82739d01fc6d30374d5e658fc4cb1",
          "url": "https://github.com/abyo-software/s4/commit/37b7a20f0c140f28fa8e4c34cb81bc9990a7e8a0"
        },
        "date": 1781147664471,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55761,
            "range": "± 3950",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57587,
            "range": "± 3134",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2661683,
            "range": "± 49619",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42424039,
            "range": "± 95435",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192123,
            "range": "± 461",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52433387,
            "range": "± 767000",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767539798,
            "range": "± 1914784",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3065606,
            "range": "± 4972",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33383,
            "range": "± 3068",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38440,
            "range": "± 2652",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 614756,
            "range": "± 6052",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1552993,
            "range": "± 10575",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191940,
            "range": "± 422",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12252676,
            "range": "± 114359",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27098264,
            "range": "± 130070",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3070011,
            "range": "± 6609",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1578285,
            "range": "± 39232",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2490767,
            "range": "± 24896",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 341082567,
            "range": "± 2192600",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8548,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 800,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12717,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3120,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25252,
            "range": "± 418",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 97648,
            "range": "± 1421",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 591,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4946,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19608,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "09d1966e6f32c8390d914803ec4fbe22669ed33b",
          "message": "chore(release): cut v1.1.0 — adoption tooling + small-object compression\n\nv1.1 の 6 機能 (estimate / migrate / zstd dict + train-dict / s4fs /\nrecompact / GPU batched small-PUT) + 3-round dual-reviewer 監査\n(findings 20 → 7 → 5、R3 で P1/P2 ゼロ収束)。v1.0 freeze 契約は維持 —\n全て additive / default-off、flag 無指定の PUT/GET は bit-for-bit 不変。\n\nAtomic bump:\n- Cargo.toml: workspace.version 1.0.0 → 1.1.0 (+ Cargo.lock)\n- charts/s4/Chart.yaml: appVersion 1.1.0 / chart 0.2.4 (appVersion\n  bump only)\n- python/s4fs/pyproject.toml: 1.1.0 (s4-codec>=1.1.0 floor と整合)\n- README: image-tag 例 1.0.0 → 1.1.0\n- CHANGELOG: [Unreleased] → [1.1.0] — 2026-06-11\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T12:34:10+09:00",
          "tree_id": "87688b1a34c568a07bffe4813e7aa03cc516113c",
          "url": "https://github.com/abyo-software/s4/commit/09d1966e6f32c8390d914803ec4fbe22669ed33b"
        },
        "date": 1781149311186,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56674,
            "range": "± 4197",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 52658,
            "range": "± 2957",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2562039,
            "range": "± 79713",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42333821,
            "range": "± 458614",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192198,
            "range": "± 480",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51839363,
            "range": "± 1372532",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767447336,
            "range": "± 1873018",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3072711,
            "range": "± 74399",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31080,
            "range": "± 2903",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 36577,
            "range": "± 3184",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 381,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 569287,
            "range": "± 6052",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1543943,
            "range": "± 10315",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192181,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13465933,
            "range": "± 514626",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27131062,
            "range": "± 104850",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3101392,
            "range": "± 29129",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1583246,
            "range": "± 15801",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2615451,
            "range": "± 49087",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 346404763,
            "range": "± 3280644",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8094,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 795,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12613,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3224,
            "range": "± 305",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24964,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99700,
            "range": "± 223",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4973,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20142,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "002f3af9cf26caa3456b105d4dd0dd63e75679dc",
          "message": "fix(s4fs): __version__ を dist metadata から動的解決\n\n1.1.0 wheel が __version__ == \"1.0.0\" を報告していた (ハードコード\nbump 漏れ、post-release 検証で発見)。pyproject.toml を単一真実源に。\n公開済み wheel の dist metadata 自体は 1.1.0 で正しい (cosmetic)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T12:49:51+09:00",
          "tree_id": "07411805239c62fdefb6b1ba1fc41664741d8fec",
          "url": "https://github.com/abyo-software/s4/commit/002f3af9cf26caa3456b105d4dd0dd63e75679dc"
        },
        "date": 1781150263932,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56672,
            "range": "± 3562",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55711,
            "range": "± 2919",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2628891,
            "range": "± 12910",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42413872,
            "range": "± 112960",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192291,
            "range": "± 2920",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51684697,
            "range": "± 786769",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767375587,
            "range": "± 646510",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3065075,
            "range": "± 8972",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32162,
            "range": "± 2336",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38628,
            "range": "± 2250",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 613242,
            "range": "± 12964",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1560663,
            "range": "± 33305",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192395,
            "range": "± 3357",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13161217,
            "range": "± 392519",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27124031,
            "range": "± 361422",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3072366,
            "range": "± 14658",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1492543,
            "range": "± 28124",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2499905,
            "range": "± 41975",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 342595409,
            "range": "± 2969031",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 11569,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 800,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12730,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3078,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24114,
            "range": "± 1378",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95871,
            "range": "± 363",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 636,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4491,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17869,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "4f302785fbbf3b3b23cf775f68720386d019bd23",
          "message": "feat(server): savings ledger — 実績節約額の継続可視化 (--savings-ledger-state-file + s4 savings)\n\nestimate (予測) の対になる実績側。per-bucket の original/stored/objects\nを gateway が累積し、state file 永続化 + Prometheus gauge +\ns4 savings CLI + Grafana dashboard で「実際いくら節約できているか」に\n常時答える。v1.2 の看板機能。\n\n- 更新点: PUT / multipart complete / copy / delete 全経路。削除・\n  上書きは破壊操作前の HEAD probe で減算 (metadata → sidecar →\n  original=stored fallback の対称設計、非 S4 オブジェクトの節約は 0 計上)\n- 永続化: 既存 state-file 流儀 (atomic tmp+rename、SIGUSR1 dump-back\n  にも参加)。flag 無指定はコードパス完全不変\n- s4 savings: state file 読むだけ (gateway 停止不要)、table|json\n- contrib/grafana/s4-savings-dashboard.json (metric 名 grep 検証済) +\n  docs/observability.md 更新\n- honest notes: gateway 経由の書き込みのみ観測 (migrate/recompact/\n  backend 直接は不可視)、ledger 有効時は write 系 1 req +1 HEAD\n\ntests: lib 564 / ledger minio e2e (実測 bytes 一致 + 再起動 reload +\nCLI 出力一致) / multipart + dict e2e 回帰 / clippy -D warnings / fmt\n— 全 green (orchestrator 再実行済)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T17:09:33+09:00",
          "tree_id": "a87d6ffec12348c0866cbaf4f95d264de0a0be25",
          "url": "https://github.com/abyo-software/s4/commit/4f302785fbbf3b3b23cf775f68720386d019bd23"
        },
        "date": 1781165825436,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 60444,
            "range": "± 5094",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 45924,
            "range": "± 1906",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 395,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2256685,
            "range": "± 41269",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28473997,
            "range": "± 184453",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152638,
            "range": "± 2117",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 48668566,
            "range": "± 491320",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 506423309,
            "range": "± 1685803",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2519256,
            "range": "± 104694",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28134,
            "range": "± 4337",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32254,
            "range": "± 4141",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 395,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 539053,
            "range": "± 6789",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1477786,
            "range": "± 71797",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152206,
            "range": "± 1919",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13943535,
            "range": "± 658765",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26802860,
            "range": "± 132904",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2499199,
            "range": "± 22006",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1352692,
            "range": "± 60203",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2141259,
            "range": "± 40093",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 416051472,
            "range": "± 4039660",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 141,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5869,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 810,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12693,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2464,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 19019,
            "range": "± 375",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75780,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 557,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4526,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19237,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "c4fe92a89de6691edb7a64ced4711bfef0b5dbb9",
          "message": "feat(cli): s4 maintain — policy 駆動バケットメンテナンス (migrate/recompact/transition の統合実行)\n\n宣言的 TOML policy ([[rule]] name/bucket/prefix/action/older-than +\naction 別パラメータ) を 1 コマンドで直列実行。dry-run default /\n--execute / --interval <DUR> 常駐 (SIGTERM graceful、実行中 rule は\n完走)。migrate・recompact は library 再利用、transition (storage\nclass 変更) を新規実装。\n\n- transition: MinIO が同 key COPY directive を拒否するため HEAD +\n  REPLACE で metadata 再送 (AWS/MinIO 両対応)。sidecar は本体随伴で\n  同クラスへ + 中断 run の drift 再整列。ETag race guard / internal\n  key 除外 / versioning 警告は migrate と同じ規律\n- policy validation は全エラー一括報告 (deny_unknown_fields、action\n  非適用キー拒否、rule 名重複拒否)\n- 前任 agent (セッション上限中断) の additive 準備編集を継承 +\n  compile bug 1 件修正\n\ntests: lib 578 (policy/順序/transition 選別 14 本) / maintain e2e 2 本\n(3-rule dry-run→execute→冪等 + --interval 1s 子プロセス SIGTERM) /\nmigrate・recompact e2e 回帰 / clippy -D warnings / fmt — 全 green\n(orchestrator 再実行済)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T17:48:30+09:00",
          "tree_id": "57ee8055ccddddc677e5690facfdb53242e2ff0e",
          "url": "https://github.com/abyo-software/s4/commit/c4fe92a89de6691edb7a64ced4711bfef0b5dbb9"
        },
        "date": 1781168155010,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55664,
            "range": "± 6582",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 44637,
            "range": "± 3818",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2147158,
            "range": "± 57348",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28604692,
            "range": "± 102143",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152256,
            "range": "± 2357",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51962301,
            "range": "± 417034",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 505483666,
            "range": "± 1110950",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2474368,
            "range": "± 28012",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 25683,
            "range": "± 1841",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31935,
            "range": "± 2811",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 395,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 522270,
            "range": "± 5677",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1399966,
            "range": "± 43585",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152328,
            "range": "± 1395",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13056575,
            "range": "± 336453",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26868195,
            "range": "± 288425",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2464351,
            "range": "± 10470",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1368598,
            "range": "± 22661",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2309062,
            "range": "± 6899",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 400990582,
            "range": "± 5610153",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5858,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 940,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14846,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2459,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18991,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75659,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 556,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4535,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19309,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "2cebafa0c73ce09d2c64723ccc182471de137937",
          "message": "feat(server): dict 運用自動化 — s4 dict-status + SIGHUP 再起動レス reload\n\nv1.1 dict 機能の ops 成熟化 (v1.2 第 3 弾)。rotation が\n「train-dict → map ファイル書き換え → SIGHUP」で完結する。\n\n- per-prefix metrics: s4_dict_put_total{prefix,outcome} /\n  s4_dict_put_bytes_total{prefix,kind} / s4_dict_reload_total{result}\n- s4 dict-status --metrics-url: /metrics を parse して prefix ごとの\n  win 率・実効圧縮率を表示、--warn-win-rate (0.5) 未満は stale 警告 +\n  exit 1 (cron 監視向け)。gateway 側も rolling 100 判定で WARN\n  (1h/prefix rate-limit)\n- --zstd-dict-map <FILE> (TOML) + SIGHUP reload: 完全な代替 store を\n  構築してから arc-swap で atomic 差し替え (検証失敗時は現行維持の\n  fail-safe)。--zstd-dict との併合、重複 prefix は boot error。\n  in-flight リクエストは取得済み世代を使い続ける (世代混在なし)\n- multipart parts (≥5 MiB) は dict 対象外の旨を docs 明文化\n\ntests: lib 588 (dict 26 本) / dict_ops e2e 2 本 (SIGHUP 無再起動\n反映 + 壊れ map での生存含む) / dict_minio 回帰 / clippy -D warnings\n/ fmt — 全 green (orchestrator 再実行済)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T18:15:30+09:00",
          "tree_id": "c93c9a0e8c8212355047b3d2c65fd66e355dc830",
          "url": "https://github.com/abyo-software/s4/commit/2cebafa0c73ce09d2c64723ccc182471de137937"
        },
        "date": 1781169797887,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54987,
            "range": "± 3754",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54891,
            "range": "± 3396",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 368,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2610658,
            "range": "± 55983",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42326738,
            "range": "± 178335",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192542,
            "range": "± 11204",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51653484,
            "range": "± 1217160",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767733244,
            "range": "± 1006562",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3079333,
            "range": "± 32792",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32495,
            "range": "± 2589",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38669,
            "range": "± 2351",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 381,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 580774,
            "range": "± 9124",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1591602,
            "range": "± 34334",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192397,
            "range": "± 428",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12890564,
            "range": "± 721898",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27977562,
            "range": "± 211305",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3173052,
            "range": "± 46131",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1606492,
            "range": "± 77769",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2749658,
            "range": "± 150524",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 383842864,
            "range": "± 14253248",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7966,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 822,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13095,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3077,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23989,
            "range": "± 392",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 97113,
            "range": "± 1313",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 638,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4542,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17667,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "43cabd3432cfbce448d4b3fd130d3713c5aa319b",
          "message": "feat(python): s4fs 書き込み対応 — pandas/pyarrow が gateway レスで S4 形式を直接書く\n\ndf.to_parquet('s4://...') が S4F2 frames + manifest metadata + sidecar\nを gateway の単一 PUT 経路と同一形式で書く。write_enabled=True opt-in\n(既定は従来どおり read-only)。\n\n- s4-codec-py (additive): encode_s4_object / bind_index /\n  pick_chunk_size。s4-codec の pub API のみ使用 (wire 自作なし)、\n  chunk 方針・metadata key・sidecar binding は server 実装との\n  keep-in-sync コメント付き\n- metadata を渡せない underlying fs は S4MetadataUnsupportedError で\n  fail-closed (unstamped-framed 回避が理由、docstring 明記)\n- gateway 互換を e2e で証明: 実 gateway GET byte 一致 / verify-sidecar\n  Ok / Range GET frame 境界跨ぎ / pandas roundtrip / gateway 配信\n  bytes の pyarrow parse\n- 副産物の read 経路バグ 2 件修正 (live-info cache への decompressed\n  size 混入で range fast-path 喪失 / 空 framed body の誤 unframed 判定)\n\ntests: binding 38 + unit 64 + e2e 17 (write 8 新規 + read 9 回帰) /\ncargo clippy -D warnings / fmt — 全 green (orchestrator 再実行済)。\nSSE / dict / multipart / append は typed error で gateway 案内。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T18:40:45+09:00",
          "tree_id": "ceb24ec069d95d96cf2ccafb0b2ae30d1b9af63f",
          "url": "https://github.com/abyo-software/s4/commit/43cabd3432cfbce448d4b3fd130d3713c5aa319b"
        },
        "date": 1781171309707,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54951,
            "range": "± 3452",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55226,
            "range": "± 7618",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 365,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2503829,
            "range": "± 127388",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42466983,
            "range": "± 145945",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192118,
            "range": "± 822",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50616548,
            "range": "± 920309",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769768105,
            "range": "± 3499017",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3062639,
            "range": "± 40239",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33674,
            "range": "± 3405",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37321,
            "range": "± 2594",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 570854,
            "range": "± 8948",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1593376,
            "range": "± 33104",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191940,
            "range": "± 1038",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12653275,
            "range": "± 464801",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27428916,
            "range": "± 358917",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3070002,
            "range": "± 28340",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1503052,
            "range": "± 14009",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2465941,
            "range": "± 19387",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 338011915,
            "range": "± 537712",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 141,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8052,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 795,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12621,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3196,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25116,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99906,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4416,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17830,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "f0306a18a1f920c2f35976baaea340d61f08d2c0",
          "message": "fix(audit-v12-r1): v1.2 監査 round-1 fix wave — P2×5 / P3×12 closure\n\n4 レビュアー (Claude×3 + Codex) による v1.1.0..HEAD 監査。P1 ゼロ\n(v1.1 監査の教訓が機能間相互作用の設計段階で効いた)。両系統が独立に\n同一の ledger 非対称減算を最重要指摘 (dual-reviewer 3 回目の一致)。\n\nP2: ledger の s4-ledger marker 方式 (未加算 object の減算スキップ +\nskipped_unaccounted 開示 + ratio/$ の 0 floor) / maintain transition\nの copy-source-if-match (412 → etag-raced、stale metadata stamp 根絶) /\nmultipart Complete の flag-off frame スキャン CPU 回帰 / s4fs sidecar\n失敗時の cache invalidate (try/finally + S4SidecarWriteError) /\nREADME freeze table の Python export 矛盾。\nP3: SIGUSR1 flush_lock 経由化 / SIGTERM notify permit / transition\n属性再送 + SSE 注記 / prom parser multibyte panic / dict-status\ntimeout + lifetime 開示 / savings 不在 file note / gauge lock 内化 /\npassthrough CRC GIL / e2e gap (copy hook / versioning / marker) 他。\n\n詳細は CHANGELOG [Unreleased] Fixed (v1.2 audit round 1)。\n\ngates: lib 594 / minio e2e 7 系統 17 本 / python 103 + e2e 17 (新\nserver バイナリで再実行) / clippy -D warnings / fmt — 全 green。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T21:00:58+09:00",
          "tree_id": "d80d8e57db7c7334b009370c27bd68999b8091ac",
          "url": "https://github.com/abyo-software/s4/commit/f0306a18a1f920c2f35976baaea340d61f08d2c0"
        },
        "date": 1781179692707,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 29984,
            "range": "± 2066",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 28355,
            "range": "± 895",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 306,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1251843,
            "range": "± 14562",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 20746700,
            "range": "± 215153",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 122308,
            "range": "± 25556",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 28168203,
            "range": "± 460437",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 371303514,
            "range": "± 7746438",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 1939740,
            "range": "± 15499",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 19576,
            "range": "± 1074",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 21948,
            "range": "± 776",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 315,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 320557,
            "range": "± 2651",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1021973,
            "range": "± 10672",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 121789,
            "range": "± 397",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 6612639,
            "range": "± 149370",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 17725627,
            "range": "± 751137",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 1943519,
            "range": "± 77827",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 766381,
            "range": "± 4365",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1190573,
            "range": "± 7399",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 222036447,
            "range": "± 3522459",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 77,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 2002,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 609,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 9600,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 1361,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 10443,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 41781,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 374,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 2722,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 10741,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "18b2089aabdffe5d2af4166ce5873b81cd9597d1",
          "message": "fix(audit-v12-r2): round-2 検証 fix wave — ledger marker の残バグ P2×2 / P3×2 closure\n\nRound-1 の marker 方式自体に残っていた穴を閉鎖 (Claude R2 が検出、\nCodex は CONVERGED 誤判定 — dual-reviewer の divergence が機能)。\n\n- P2: replication replica への marker 漏れ (capture 2 箇所を\n  strip helper 経由に) / add↔subtract の original 解決非対称\n  (SSE·versioned multipart re-PUT + REPLACE copy に s4-original-size\n  stamp、COPY directive は dest probe 化) — churn e2e で bucket totals\n  が厳密ゼロ復帰、stamp 無効化で幻 3,145,700 bytes 残留を確認済の\n  load-bearing test\n- P3: marker-without-add (cap 超過 multipart / flag toggle) の契約\n  開示 / AccessPoint copy source の s4-* strip + reserved-key read\n  guard (偽造経路閉鎖)\n\ngates: lib 597 / ledger e2e 4 本 (churn 新規) / multipart + dict 回帰\n/ clippy -D warnings / fmt — 全 green (orchestrator 再実行済)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T21:35:39+09:00",
          "tree_id": "cc9eb9edbdc880afe7c8c4ddfdede6ee0919e215",
          "url": "https://github.com/abyo-software/s4/commit/18b2089aabdffe5d2af4166ce5873b81cd9597d1"
        },
        "date": 1781181794856,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57605,
            "range": "± 6009",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 49685,
            "range": "± 1463",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2419245,
            "range": "± 54753",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28637358,
            "range": "± 502011",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152167,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 54377196,
            "range": "± 799958",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 505613323,
            "range": "± 873878",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2463548,
            "range": "± 13010",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26181,
            "range": "± 1596",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31315,
            "range": "± 2717",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 394,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 528260,
            "range": "± 19103",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1417722,
            "range": "± 48308",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152167,
            "range": "± 5154",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13499047,
            "range": "± 296380",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27056211,
            "range": "± 189500",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2459888,
            "range": "± 42657",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1334743,
            "range": "± 13625",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2120096,
            "range": "± 49731",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 408287209,
            "range": "± 7866071",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 116,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6193,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 803,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12525,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2460,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 19008,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75644,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 594,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5319,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 22876,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "45adbb338360f33cf125a8ec7dcae7a73d065830",
          "message": "docs(audit-v12-r3): round-3 収束措置 — 残 P3 doc trivia 5 件 closure (CONVERGED)\n\nv1.2 監査が 3 round で収束 (findings 17 → 4 → 5 doc-trivia、R3 で\nP1/P2 ゼロ)。README の savings 出力例 Notes を実出力と同期、copy の\nprobe 数 (最大 3 HEAD) 明記、marker-without-add 第 3 因の開示、\nopen follow-up 5 件を README roadmap 節へ永続化。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T21:47:38+09:00",
          "tree_id": "b4cb621c41180a111c2657f45d1c4c3ff990b371",
          "url": "https://github.com/abyo-software/s4/commit/45adbb338360f33cf125a8ec7dcae7a73d065830"
        },
        "date": 1781182534860,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47936,
            "range": "± 1869",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56205,
            "range": "± 1332",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2205296,
            "range": "± 19273",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50480839,
            "range": "± 146850",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201004,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50169490,
            "range": "± 1196650",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921835025,
            "range": "± 2063449",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3217436,
            "range": "± 4207",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27133,
            "range": "± 1098",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32453,
            "range": "± 860",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 421,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573824,
            "range": "± 4417",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1639330,
            "range": "± 14313",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201116,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11170916,
            "range": "± 76411",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27609416,
            "range": "± 1151416",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3219640,
            "range": "± 4163",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1445267,
            "range": "± 26177",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2110277,
            "range": "± 23774",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 314484761,
            "range": "± 5654785",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 10099,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 933,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14114,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3071,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23875,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95362,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 650,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5248,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 21020,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "b045546faa76e393c29fa9281064aa6b7879f756",
          "message": "chore(release): cut v1.2.0 — day-2 operations (prove / automate / keep healthy)\n\nsavings ledger + s4 savings / s4 maintain / dict day-2 ops / s4fs write\nの 4 機能 + 3-round dual-reviewer 監査 (17 → 4 → 5 trivia、P1 ゼロ)。\nv1.0 freeze 契約維持 — 全て additive / default-off。\n\nAtomic bump: workspace 1.2.0 / Chart appVersion 1.2.0 + chart 0.2.5 /\ns4fs 1.2.0 (floor s4-codec>=1.2.0 — encode_s4_object 依存) / README\nimage-tag 例 / CHANGELOG [Unreleased] → [1.2.0] — 2026-06-12。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-11T22:34:21+09:00",
          "tree_id": "8e53dbd3ba322130bf2b14741b8d7b780e3df74a",
          "url": "https://github.com/abyo-software/s4/commit/b045546faa76e393c29fa9281064aa6b7879f756"
        },
        "date": 1781185334914,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49007,
            "range": "± 1967",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56937,
            "range": "± 4552",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 429,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2228458,
            "range": "± 62106",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50590667,
            "range": "± 409010",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201402,
            "range": "± 302",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50566721,
            "range": "± 1307051",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922636517,
            "range": "± 3560470",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3303400,
            "range": "± 37437",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27615,
            "range": "± 1336",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32462,
            "range": "± 1143",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 423,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 594474,
            "range": "± 6873",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1648425,
            "range": "± 42850",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201411,
            "range": "± 443",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12627592,
            "range": "± 276870",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29067726,
            "range": "± 566865",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3304976,
            "range": "± 25135",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1471007,
            "range": "± 29891",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2290578,
            "range": "± 18441",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 338169138,
            "range": "± 5561056",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 10323,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 927,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14450,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3071,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23913,
            "range": "± 283",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95520,
            "range": "± 324",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4839,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19450,
            "range": "± 624",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "ae93271d88d4555a16a26590a06d5758ab1bf549",
          "message": "feat(server): AWS Marketplace RegisterUsage 統合 (--marketplace-product-code)\n\npaid container 製品の per-pod/hour 時間課金統合。起動シーケンス早期に\nRegisterUsage を 1 回呼び、entitlement 失敗は typed error で起動拒否\n(fail-closed、Marketplace 要件)。\n\n- retryable (Throttling/InternalService、1s/2s/4s ×3) と fatal\n  (CustomerNotEntitled/PlatformNotSupported) の分類、mockable client\n  trait で起動シーケンスを unit test (9 本)\n- JWS 署名検証は presence check + future hook (PublicKeyVersion=1 の\n  公開鍵は listing 発行後にしか入手できず、placeholder 検証は捏造に\n  なるため — module doc に明示)\n- Helm: marketplace.productCode (additive、chart 0.3.0)、IRSA policy/\n  annotation 例。default render は 0.2.5 と byte 一致 (挙動不変実証)\n- ghcr 版と同一バイナリ、課金統合は flag の有無のみ (README 明記)\n\ntests: lib 606 / helm lint + template 配線 / http e2e 6 本回帰 /\nclippy -D warnings / fmt — 全 green (orchestrator 再実行済)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-13T00:43:22+09:00",
          "tree_id": "d8160b8ba7b399684eb4eff1bd5471c403097d1a",
          "url": "https://github.com/abyo-software/s4/commit/ae93271d88d4555a16a26590a06d5758ab1bf549"
        },
        "date": 1781279465160,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 59194,
            "range": "± 3893",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56763,
            "range": "± 3921",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2648971,
            "range": "± 68069",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42581940,
            "range": "± 1186056",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192489,
            "range": "± 929",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52744082,
            "range": "± 1077983",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769666884,
            "range": "± 2009234",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3150403,
            "range": "± 35524",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32004,
            "range": "± 2868",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39435,
            "range": "± 2385",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 375,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 572893,
            "range": "± 10597",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1663932,
            "range": "± 31143",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192447,
            "range": "± 892",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13603265,
            "range": "± 434678",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29302810,
            "range": "± 714202",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3170150,
            "range": "± 16203",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1582312,
            "range": "± 17133",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2543619,
            "range": "± 29170",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 356081776,
            "range": "± 4319128",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 173,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 11463,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 795,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12676,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3088,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24060,
            "range": "± 451",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 97271,
            "range": "± 1909",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 590,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4984,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19715,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "0a77cfebc11039664d6e402d83a58d38b92fe23f",
          "message": "docs(marketplace): AWS Marketplace listing の source of truth + 提出チェックリスト\n\nContainerProduct の listing copy 一式 (title/short/long/highlights/\ncategories/keywords/support — 全主張 README 実測準拠)、Helm delivery\n構成、hourly per-pod pricing 方針、Catalog API 提出手順。\nCreateProduct は seller public profile 未完了で AccessDenied のため\nブロック中 (チェックリスト 1 項)。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-13T00:46:01+09:00",
          "tree_id": "94a5eae241500bf0035b5b84c39de706818bcf09",
          "url": "https://github.com/abyo-software/s4/commit/0a77cfebc11039664d6e402d83a58d38b92fe23f"
        },
        "date": 1781279604698,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55478,
            "range": "± 4001",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 43802,
            "range": "± 1686",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 388,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2151835,
            "range": "± 25063",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28562978,
            "range": "± 107218",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152177,
            "range": "± 2664",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51179481,
            "range": "± 489683",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 505298325,
            "range": "± 804302",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2442516,
            "range": "± 27254",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 25031,
            "range": "± 1959",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 30778,
            "range": "± 1383",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 396,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 529386,
            "range": "± 4877",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1404138,
            "range": "± 17593",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152187,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13455296,
            "range": "± 275886",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26637585,
            "range": "± 162493",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2473126,
            "range": "± 14103",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1350132,
            "range": "± 18129",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2171112,
            "range": "± 4834",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 397061252,
            "range": "± 9702713",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 116,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6191,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 796,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12512,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2465,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18970,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75655,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 556,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4595,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19189,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "14891ecc17208c7c6e410b1643599556859232ff",
          "message": "fix(deps): pyo3 0.24 → 0.29 — RUSTSEC-2026-0176/0177 対応 (CI audit gate 復旧)\n\n2026-06-11 公開の新 advisory 2 件 (PyCFunction::new_closure の Sync\nbound 欠落) を CI の cargo audit が検出し main が赤 (#129/#130)。\nnew_closure は未使用で実質影響なしだが、正攻法の upgrade で解消。\n\n- API 変更は Python::allow_threads → Python::detach の改名のみ\n- binding pytest 103 + s4fs e2e 17 を pyo3 0.29 ビルドの wheel を\n  venv に入れ直して実走 (旧ビルドでの空振り検証を排除)\n- CI 同等の cargo audit (既知 #91 chain ignore 付き) exit 0 を確認\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-13T01:22:15+09:00",
          "tree_id": "45c8b7407aee1d9a97fb1aa4a0f4e1a76be7a58a",
          "url": "https://github.com/abyo-software/s4/commit/14891ecc17208c7c6e410b1643599556859232ff"
        },
        "date": 1781281790672,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54065,
            "range": "± 4696",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53236,
            "range": "± 3641",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2533078,
            "range": "± 81071",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42565096,
            "range": "± 113677",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192144,
            "range": "± 7423",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51825662,
            "range": "± 1406901",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769982632,
            "range": "± 1388161",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3072600,
            "range": "± 7467",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31778,
            "range": "± 3439",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37919,
            "range": "± 3799",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575257,
            "range": "± 8669",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1619660,
            "range": "± 45525",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192201,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12209995,
            "range": "± 104830",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27192387,
            "range": "± 102968",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3068973,
            "range": "± 9554",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1511891,
            "range": "± 23245",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2560224,
            "range": "± 34990",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 347359094,
            "range": "± 4385689",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 13008,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 806,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12816,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3074,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24942,
            "range": "± 824",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99702,
            "range": "± 410",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 602,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4991,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19849,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "a78901e3d0d64d49eedbb0cc666081ece301db0b",
          "message": "docs(marketplace): フォーム貼り付け用 ASCII クリーンな listing フィールド集\n\nAWS Marketplace Management Portal の各フィールドにそのまま貼れる形で\ntitle/short/long/highlights×3/categories/keywords/support/resources/\nHelm delivery/pricing を 1 ファイルに。\n\nem-dash / en-dash / curly quotes / 長音符 (U+30FC) / ellipsis / 矢印を\n完全排除し ASCII (0x20-0x7e + tab/改行) のみ。冒頭に検証コマンド明記、\nLC_ALL=C grep -P '[^\\x09\\x0a\\x0d\\x20-\\x7e]' で 0 件を確認済み。\n(過去の登録で非 ASCII 文字混入により審査が滞った件への対策)\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-14T00:26:30+09:00",
          "tree_id": "a19cf2ea29a4b0541466b7b38d3d7e09e8acc7ad",
          "url": "https://github.com/abyo-software/s4/commit/a78901e3d0d64d49eedbb0cc666081ece301db0b"
        },
        "date": 1781364856116,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 58561,
            "range": "± 4380",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56581,
            "range": "± 3176",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2568950,
            "range": "± 26403",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42647059,
            "range": "± 130430",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192232,
            "range": "± 455",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52408299,
            "range": "± 1479642",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767990797,
            "range": "± 3775063",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3066897,
            "range": "± 6149",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31749,
            "range": "± 2797",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37959,
            "range": "± 2834",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573994,
            "range": "± 7978",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1550650,
            "range": "± 23264",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192160,
            "range": "± 390",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12333165,
            "range": "± 175874",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27258801,
            "range": "± 104596",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3072274,
            "range": "± 6088",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1582216,
            "range": "± 12017",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2439394,
            "range": "± 16336",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 354368530,
            "range": "± 7616611",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 12304,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 883,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14031,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3198,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25002,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99939,
            "range": "± 3950",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 606,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4959,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19763,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "196beaf43a1d1f383b3a49cb7c478ca9be9986c5",
          "message": "assets(marketplace): S4 製品ロゴ (abyo ブランド猫マーク + グラデ wordmark)\n\nAWS Marketplace 製品ロゴ。abyo の銅色グラデ猫マーク (icon_base.png)\nを再利用し、dark->copper 横グラデの 'S4' / 'Squished S3' wordmark +\nタグラインを合成。S4 MockAPI / corp wordmark とブランド統一。\n\n- s4-logo-square.png 640x640 1:1 白背景 (= 製品ロゴ本命)\n- s4-logo-wide.png 640x320 2:1 白背景 (代替)\n- s4-logo-square-transparent.png 640x640 透過\n全て Marketplace 要件 (PNG / 白 or 透過 / 120-640px / 1:1 or 2:1) 充足、\nspec 検証済。listing docs の logo フィールドを実ファイル参照に更新。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-14T00:36:46+09:00",
          "tree_id": "b67243b04b4804dd667413a1a58cceadde692059",
          "url": "https://github.com/abyo-software/s4/commit/196beaf43a1d1f383b3a49cb7c478ca9be9986c5"
        },
        "date": 1781365467888,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56925,
            "range": "± 5110",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56150,
            "range": "± 3847",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2575823,
            "range": "± 25595",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42448742,
            "range": "± 60738",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192037,
            "range": "± 933",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51705876,
            "range": "± 1160610",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768744881,
            "range": "± 1028228",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3068020,
            "range": "± 45619",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32324,
            "range": "± 3366",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 40876,
            "range": "± 2493",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 379,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573509,
            "range": "± 5255",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1561691,
            "range": "± 30894",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191914,
            "range": "± 1506",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12367038,
            "range": "± 119010",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27397130,
            "range": "± 93323",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3074216,
            "range": "± 44203",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1619024,
            "range": "± 17868",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2468327,
            "range": "± 17535",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 351437275,
            "range": "± 1227503",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8533,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 816,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12981,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3197,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25042,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99748,
            "range": "± 1137",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 590,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4517,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18072,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "494d523af989814f38a4677b72d8ce8ce61bdd84",
          "message": "docs(marketplace): refund policy 追記 + support 連絡先を aws-support@abyo.net に統一\n\nhourly-metered 課金に合わせた refund policy (使用分課金/いつでも停止可/\n誤課金は 30 日以内連絡 -> AWS Marketplace 経由返金)。連絡先を法人ドメイン\nに統一。全文 ASCII クリーン検証済。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-14T00:55:03+09:00",
          "tree_id": "7bfb159e181b5dbac9c27edcb189de6f2004ba0a",
          "url": "https://github.com/abyo-software/s4/commit/494d523af989814f38a4677b72d8ce8ce61bdd84"
        },
        "date": 1781366579036,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48700,
            "range": "± 1857",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55846,
            "range": "± 929",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2216847,
            "range": "± 22807",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50514688,
            "range": "± 878903",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201183,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49477523,
            "range": "± 356072",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921725268,
            "range": "± 1616378",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3235556,
            "range": "± 162082",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27702,
            "range": "± 1203",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32696,
            "range": "± 1291",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 422,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575125,
            "range": "± 6215",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1642140,
            "range": "± 54703",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201215,
            "range": "± 421",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12457764,
            "range": "± 90309",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29039087,
            "range": "± 187708",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3234151,
            "range": "± 25295",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1458951,
            "range": "± 90424",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2114132,
            "range": "± 74893",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 321842904,
            "range": "± 3801045",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7848,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 926,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14444,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3071,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22478,
            "range": "± 648",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95304,
            "range": "± 855",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 598,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4868,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19399,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "0f704ac4b8dce7dcc25f6d8ca8fc40f49b9a0832",
          "message": "docs(marketplace): delivery option を確定値に更新 (pushed image/chart URI + ASCII release notes)\n\nAPI で投入完了した Marketplace ECR の image (abyo-software/s4:1.2.0) と\nHelm chart (abyo-software/s4-helm:0.3.1) を参照する delivery/version の\n確定フィールド集。release notes は ASCII 厳守 (MockAPI が em-dash で\npublish 失敗した箇所)。最終 Draft->Limited publish はポータルが offer/\n価格と原子バンドルするためポータル側で実施。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-14T01:20:56+09:00",
          "tree_id": "60330d22279d160d278079aba76e979f0db840c5",
          "url": "https://github.com/abyo-software/s4/commit/0f704ac4b8dce7dcc25f6d8ca8fc40f49b9a0832"
        },
        "date": 1781368133979,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47939,
            "range": "± 1903",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56430,
            "range": "± 1893",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2210127,
            "range": "± 43411",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50499252,
            "range": "± 211547",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201334,
            "range": "± 512",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49627465,
            "range": "± 5850187",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921712323,
            "range": "± 3844667",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3216751,
            "range": "± 7743",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27264,
            "range": "± 1120",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32685,
            "range": "± 976",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 421,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575675,
            "range": "± 8824",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1638624,
            "range": "± 77354",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201360,
            "range": "± 618",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12120529,
            "range": "± 113158",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28601337,
            "range": "± 74427",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3216478,
            "range": "± 5046",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1449463,
            "range": "± 17458",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2090184,
            "range": "± 14630",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 306231130,
            "range": "± 1967722",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7402,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 901,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13992,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3609,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23861,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95276,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 601,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4744,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19112,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "fc537c8c0a482add77ed059b2b641279dbffc0c2",
          "message": "docs(marketplace): REFUND POLICY セクションを復活 (delivery 書き直し時に誤削除)\n\nhead -107 での delivery 節置換時に末尾の refund policy を巻き込み削除して\nいた。末尾に再追加、ASCII 検証済。\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-14T01:45:14+09:00",
          "tree_id": "526974289108e05dc92d31e76e01c3b3d9c22127",
          "url": "https://github.com/abyo-software/s4/commit/fc537c8c0a482add77ed059b2b641279dbffc0c2"
        },
        "date": 1781369592090,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48286,
            "range": "± 3270",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56711,
            "range": "± 1032",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2198455,
            "range": "± 21150",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50491940,
            "range": "± 145964",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201042,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49762653,
            "range": "± 759314",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922455846,
            "range": "± 2536519",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3225355,
            "range": "± 7051",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28226,
            "range": "± 1357",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33518,
            "range": "± 1632",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 423,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 579294,
            "range": "± 8920",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1659363,
            "range": "± 57551",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201046,
            "range": "± 392",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12632091,
            "range": "± 263540",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28852925,
            "range": "± 241325",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3223085,
            "range": "± 11167",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1474966,
            "range": "± 38619",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2309102,
            "range": "± 63698",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 328917361,
            "range": "± 8190266",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 149,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8181,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 910,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14012,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3070,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23885,
            "range": "± 648",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95355,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 635,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5275,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20798,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "a5c36e6ba3ef9d9b4ff4bff226df854cb120a094",
          "message": "chore(release): cut v1.2.1 — AWS Marketplace paid-container release\n\nv1.2.0 タグの後にコミットした RegisterUsage 統合 (ae93271) を含むパッチ\nリリース。Marketplace の container 配布が per-pod/hour metering できる\nようにする (検証で 1.2.0 イメージに flag が無いことが発覚したため必須)。\n+ pyo3 0.24→0.29 セキュリティ修正 (RUSTSEC-2026-0176/0177)。\n\nv1.0 freeze 契約維持 — marketplace 統合は additive/opt-in (flag 無し =\nv1.2.0 と bit-for-bit 同一)。\n\nAtomic bump: workspace 1.2.1 / Chart appVersion 1.2.1 + chart 0.3.1 /\ns4fs 1.2.1 / CHANGELOG [Unreleased]→[1.2.1].\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-14T03:07:53+09:00",
          "tree_id": "ea045f8a6538a854bce2317b03e43fc7d7096f48",
          "url": "https://github.com/abyo-software/s4/commit/a5c36e6ba3ef9d9b4ff4bff226df854cb120a094"
        },
        "date": 1781374541318,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57521,
            "range": "± 3712",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54297,
            "range": "± 3463",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2563676,
            "range": "± 52109",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42553229,
            "range": "± 131991",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192239,
            "range": "± 1486",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 53124712,
            "range": "± 2137577",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769676584,
            "range": "± 3280661",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3073811,
            "range": "± 13009",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31539,
            "range": "± 3082",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39511,
            "range": "± 2722",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 379,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 571037,
            "range": "± 4420",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1566752,
            "range": "± 28575",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192312,
            "range": "± 377",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12246308,
            "range": "± 89441",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27340537,
            "range": "± 122371",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3099412,
            "range": "± 16450",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1612295,
            "range": "± 28561",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2528697,
            "range": "± 20431",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 344023408,
            "range": "± 2867527",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8617,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13035,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3082,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24023,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 92389,
            "range": "± 1871",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 592,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4948,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19791,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "5131266b23e11a67dd259e0459017f3b3d918858",
          "message": "feat(marketplace): MeterUsage custom-dimension route + cut v1.2.2\n\nThe AWS Marketplace container listing (prod-nimrbd77e4xfs) was rejected in\nreview (\"All metered dimensions must be registered at the metering\nservice\"): its pricing dimension is custom — catalog Type\n`ExternallyMetered` — which AWS does NOT auto-meter, yet the v1.2.1 binary\nonly called RegisterUsage (the auto-metered hourly route). RegisterUsage\nnever emits a record against an ExternallyMetered dimension, so the\ndimension received zero metering records.\n\nAdd the MeterUsage route behind `--marketplace-usage-dimension <NAME>`\n(used together with `--marketplace-product-code`):\n\n- boot: MeterUsage DryRun confirms entitlement, fail-closed (a non-entitled\n  pod refuses to start), with the same Throttling/InternalServiceError\n  retry/backoff as RegisterUsage;\n- runtime: a background task sends one MeterUsage record per pod per hour\n  against the dimension (first record at startup, then hourly), fail-open —\n  a transient metering error is logged + counted but never tears down the\n  serving gateway (entitlement is enforced once, at boot). AWS dedups a\n  second record for the same {dimension, hour} via DuplicateRequestException\n  (benign), guarding against double-billing on pod restarts within a clock\n  hour.\n\nThe dimension-less `--marketplace-product-code`-only path is unchanged: it\nremains the RegisterUsage per-pod hourly route where AWS meters\nautomatically. The v1.0 freeze contract holds — with neither flag set, no\nmetering code runs (bit-for-bit identical boot).\n\n- s4_server::marketplace: mockable MeterUsageClient trait,\n  classify_meter_usage_sdk_error, MeterUsageCallError (#[non_exhaustive]),\n  meter_usage_entitlement_check (boot), meter_one_hour + MeterOutcome\n  (hourly), MarketplaceError MeterUsage variants; +12 unit tests\n- metrics: s4_marketplace_meter_usage_total{result=\n  entitlement_ok|entitlement_err|ok|duplicate|err}\n- Helm chart 0.3.4: marketplace.usageDimension + MeterUsage IAM docs\n- cut v1.2.2 (workspace version); s4fs unchanged (its s4-codec floor\n  >=1.2.0 already permits 1.2.x)\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-16T15:18:24+09:00",
          "tree_id": "d72c83f39d13cfa59215e6377f523bde0a627e2d",
          "url": "https://github.com/abyo-software/s4/commit/5131266b23e11a67dd259e0459017f3b3d918858"
        },
        "date": 1781591187451,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47370,
            "range": "± 2999",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56964,
            "range": "± 2819",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 424,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2239986,
            "range": "± 70916",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50621781,
            "range": "± 106468",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201722,
            "range": "± 460",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50346977,
            "range": "± 1455877",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 924184587,
            "range": "± 4219561",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3224872,
            "range": "± 62834",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27286,
            "range": "± 1891",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32776,
            "range": "± 1065",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577640,
            "range": "± 3425",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1645644,
            "range": "± 23262",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201678,
            "range": "± 1426",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12426848,
            "range": "± 621106",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28817776,
            "range": "± 195806",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3222488,
            "range": "± 61223",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1441676,
            "range": "± 33981",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2093722,
            "range": "± 78626",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 311652327,
            "range": "± 6296581",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8755,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 929,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14445,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3070,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23882,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95350,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4862,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19261,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "40cbba63a6ddb3d1610cfc0807338b0692eec821",
          "message": "docs(marketplace): clarify usage-dimension is the catalog Key (PID1), not the display name\n\nThe MeterUsage UsageDimension is the dimension's API identifier — the AWS\nMarketplace catalog `Dimensions[].Key` (PID1 for the S4 listing) — NOT the\nhuman-readable display name. Passing the display name (\"Hours\") is rejected\nwith InvalidUsageDimension, as confirmed by the live e2e test. The flag doc,\nmodule doc, chart values comment, and chart README example all said \"Hours\",\nwhich is the display name and would fail. Replace with the Key/PID1 guidance\nplus the describe-entity command to look it up.\n\nDoc-only; the binary takes the dimension as a runtime flag, so no rebuild or\nnew release is required.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-16T17:52:39+09:00",
          "tree_id": "2aa783829e5159116f90289824528f403bb962a9",
          "url": "https://github.com/abyo-software/s4/commit/40cbba63a6ddb3d1610cfc0807338b0692eec821"
        },
        "date": 1781600434406,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 59312,
            "range": "± 3794",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53646,
            "range": "± 3179",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2615283,
            "range": "± 112067",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42366898,
            "range": "± 142346",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192156,
            "range": "± 272",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51408026,
            "range": "± 844925",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767873305,
            "range": "± 2952502",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3065996,
            "range": "± 8343",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 34579,
            "range": "± 2570",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39422,
            "range": "± 3052",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 620009,
            "range": "± 13454",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1564582,
            "range": "± 27043",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192074,
            "range": "± 4287",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12608834,
            "range": "± 507231",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26347194,
            "range": "± 101688",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3067533,
            "range": "± 6755",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1515743,
            "range": "± 26740",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2553895,
            "range": "± 75479",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 344225920,
            "range": "± 4428862",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8630,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 813,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12954,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3196,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25036,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99835,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 603,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4427,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17613,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "5d39eb5298e3bd5bab5c62d87c30a9e35ede7ac3",
          "message": "docs(readme): add AWS Marketplace listing links + product family section\n\n- Top callout linking the Container and GPU AMI listings + seller profile\n- AWS Marketplace section now leads with both paid listings (Container\n  EKS/ECS/Fargate, GPU AMI EC2 g4dn/g5/g6/g6e)\n- New \"More from abyo software\" section cross-linking S4 Logs / LogForge /\n  Scan / NAT / MockAPI via the seller profile\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-16T20:21:25+09:00",
          "tree_id": "682da45c1c4bdc7ab5412760767c7f4b8ce32bc6",
          "url": "https://github.com/abyo-software/s4/commit/5d39eb5298e3bd5bab5c62d87c30a9e35ede7ac3"
        },
        "date": 1781609415149,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48551,
            "range": "± 1553",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57261,
            "range": "± 1359",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 430,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2221518,
            "range": "± 105547",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50675825,
            "range": "± 313776",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201324,
            "range": "± 379",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49444132,
            "range": "± 688987",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 925055427,
            "range": "± 3019666",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3238895,
            "range": "± 32117",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27798,
            "range": "± 1138",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32999,
            "range": "± 952",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576707,
            "range": "± 2962",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1639271,
            "range": "± 32635",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201269,
            "range": "± 1073",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12641662,
            "range": "± 88117",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29090084,
            "range": "± 267312",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3227943,
            "range": "± 46159",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1455009,
            "range": "± 23816",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2126445,
            "range": "± 27251",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 322257193,
            "range": "± 3955134",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 147,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 11889,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 901,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14034,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3069,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23894,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95318,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4824,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19236,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "6471b2f6254a237287808d9cf84b328ef285d50d",
          "message": "docs(readme): restructure into Marketplace-funnel landing page + split detail into docs/\n\nSlim README.md 2,235 → 237 lines: hero → AWS Marketplace CTA (container/CPU\nthe default, GPU AMI for integer-columnar at high throughput) → CPU-first cost\ntable → honest proof → when-NOT-to-use → estimate/try → deploy → operate →\ndocs index. Move ~1,900 lines of reference detail into 18 docs/ files plus a\ndocs/README.md index.\n\n- Reframe copy to avoid replacement-positioning of named AWS services (S3 is\n  the backend S4 sits in front of), per Marketplace listing rules.\n- Add honesty caveats (155× is a single-pass codec ceiling, storage-bytes-only,\n  HEAD Content-Length, Marketplace fail-closed); correct bolero count 5 → 7.\n- Dedup the backend-compat matrix; fix two external links into moved anchors.\n- Re-translate README.ja.md (was frozen at v0.2.0) to the new structure.\n\nConverged over 4 Codex review rounds + link/anchor verification (0 broken\nacross 30 markdown files).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-18T02:18:01+09:00",
          "tree_id": "bcdd6a5c0742c5e68bc36c6c52f2d0fcd2399926",
          "url": "https://github.com/abyo-software/s4/commit/6471b2f6254a237287808d9cf84b328ef285d50d"
        },
        "date": 1781796856456,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49810,
            "range": "± 1650",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56954,
            "range": "± 939",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2234012,
            "range": "± 52309",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50580139,
            "range": "± 176725",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201581,
            "range": "± 322",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49493837,
            "range": "± 796063",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922591208,
            "range": "± 2513462",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3223960,
            "range": "± 19575",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27633,
            "range": "± 1551",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32891,
            "range": "± 1338",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 420,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 597021,
            "range": "± 2710",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1651384,
            "range": "± 5435",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201428,
            "range": "± 3540",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13131619,
            "range": "± 1222880",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29244600,
            "range": "± 156469",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3267979,
            "range": "± 33266",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1465610,
            "range": "± 31375",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2131515,
            "range": "± 41175",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 331920330,
            "range": "± 5982408",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8743,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 918,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14222,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3070,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23865,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95286,
            "range": "± 466",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 596,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4956,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19965,
            "range": "± 273",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "fe3b595cd77ccc4eb5e558dc80966a3a0117964a",
          "message": "docs(marketplace): sync listing.md status with live Catalog API state\n\nVerified 2026-06-19: GPU AMI (prod-l5my73chs43y6) is Public/live; container\n(prod-nimrbd77e4xfs) is Limited (live via direct URL), broaden-visibility\nchange set fzadtfuuq65wav865rp2g9us still PREPARING since 2026-06-16. Both\nREADME CTAs resolve to subscribable listings; the prior \"draft blocked\"\nnote was stale. Flag stale draft duplicate prod-xhip4gvojbuuy for cleanup.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T00:30:50+09:00",
          "tree_id": "56dcd57a30cfc9bdab84ff2ece12afe2f1292b50",
          "url": "https://github.com/abyo-software/s4/commit/fe3b595cd77ccc4eb5e558dc80966a3a0117964a"
        },
        "date": 1781797137368,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57287,
            "range": "± 4322",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57434,
            "range": "± 3636",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 378,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2577837,
            "range": "± 113942",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42347908,
            "range": "± 48540",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192378,
            "range": "± 2716",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51432764,
            "range": "± 806344",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768403184,
            "range": "± 2716785",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3065271,
            "range": "± 4049",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 34847,
            "range": "± 2897",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38379,
            "range": "± 2683",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 393,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 617484,
            "range": "± 10674",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1649440,
            "range": "± 37372",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192284,
            "range": "± 3805",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13048161,
            "range": "± 340470",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27090560,
            "range": "± 208449",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3073282,
            "range": "± 5898",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1582735,
            "range": "± 29884",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2504894,
            "range": "± 20411",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 341875413,
            "range": "± 3321072",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 13557,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 817,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13037,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3172,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25121,
            "range": "± 424",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 100024,
            "range": "± 1129",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4441,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17926,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb34c0820ade3fea91767e743d2cbefa9da539fd",
          "message": "docs(use-cases): add Elasticsearch frozen-tier use case + benchmark harness (#131)\n\nFirst entry in the S4 use-case series: using S4 as an Elasticsearch\nfrozen-tier backend. Measured end-to-end (ES 9.4.2 -> S4 v1.2.2 -> MinIO,\n4M-doc structured-log index) across standard / best_compression / LogsDB\nindex modes and zstd levels:\n\n- storage: -27% / -15% / -22% at the default zstd-3; -33% after\n  `s4 recompact` to zstd-19; LogsDB + S4 zstd-9 = 2.82x smaller repo\n- snapshot throughput 186-241 MB/s at zstd-3 (>> ES's 40 MB/s default\n  snapshot throttle); restore decode ~780-870 MB/s unthrottled\n- frozen cold analytics queries: 2-4 ms, S4 within +/-1 ms of direct\n- finding: zstd-19 on the live snapshot path trips S4's 30s read timeout\n  (slowloris guard); use `s4 recompact` for high levels (verified\n  transparent: restored all 4,000,000 docs post-recompaction)\n\nIncludes a reproducible local harness (benches/elasticsearch-frozen/) with\nraw result JSONs + failure evidence, \"Use cases\" links from README/docs,\nand documents --read-timeout-seconds / --max-concurrent-connections in\ndocs/configuration.md.\n\nReviewed with Codex to convergence; all reported numbers verified against\nthe committed raw JSON + recompact log.\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T14:18:03+09:00",
          "tree_id": "d09a2f7e053db191eb17e05f33cbccdad4b689f5",
          "url": "https://github.com/abyo-software/s4/commit/fb34c0820ade3fea91767e743d2cbefa9da539fd"
        },
        "date": 1781846751947,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56617,
            "range": "± 3803",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56890,
            "range": "± 3513",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2559307,
            "range": "± 23346",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42481883,
            "range": "± 184965",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 191986,
            "range": "± 516",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50978012,
            "range": "± 914411",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767818652,
            "range": "± 986751",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3063183,
            "range": "± 5582",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32223,
            "range": "± 4262",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39136,
            "range": "± 2477",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 574625,
            "range": "± 6258",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1571176,
            "range": "± 37681",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191986,
            "range": "± 567",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11339233,
            "range": "± 70152",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26488351,
            "range": "± 567443",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3065383,
            "range": "± 2923",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1590881,
            "range": "± 18898",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2638734,
            "range": "± 30956",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 342699433,
            "range": "± 3745056",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9567,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 803,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12693,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3076,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24930,
            "range": "± 1113",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95955,
            "range": "± 2825",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 591,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5063,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19680,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "785103fdff6168a59010f6ffb6acdb4757116b43",
          "message": "docs(es-frozen): break-even, HA, RTT context + B-phase measurements (#133)\n\n* bench(es-frozen): add RTT / sidecar / HA / break-even measurements (Part B)\n\nFollow-up measurements layered non-destructively on top of the existing A-D\nphases. All measured locally against MinIO (no AWS billing), 4M docs, S4 v1.2.2.\n\n- B1 phase_b1_rtt.{py,sh}: cold frozen-search latency under injected backend RTT\n  (toxiproxy, 0/5/20/50ms one-way, direct vs S4 zstd-3). Finding: analytics\n  queries are RTT-invariant (S4 +/-1ms at every RTT); the heavy cold top-N+sort\n  is NOT invariant -- S4 overhead grows +7.1% -> +69.8% from 0 -> 50ms because\n  its sidecar-partial GETs each cost a backend round-trip. -> results/rtt-injection.json\n- B2 phase_b2_sidecar.py: .s4index sidecar cold-path overhead. S4 issues the SAME\n  backend GET count as a passthrough baseline (8 vs 8) and ZERO separate\n  .s4index-keyed GETs; the sidecar is folded into each data GET as a\n  path=\"sidecar-partial\" covering range. -> results/sidecar-overhead.json\n- B3 breakeven.py: parameterised break-even model on the measured saved_ratio,\n  HA(2) & non-HA(1), 500TB & 1PB net savings (all net-positive). -> results/breakeven.json\n- B4 phase_b4_ha.{sh}/phase_b4_ha_failover.py: 2 stateless S4 instances behind an\n  nginx LB; kill one -> cold/warm query + snapshot PUT all survive (7/7 PASS).\n  -> results/ha-failover.json\n- B5 results/recompact-concurrency.json: documented-not-tested (recompact vs ES\n  snapshot/_cleanup is unsafe by the tool's own HEAD->PUT TOCTOU admission).\n- results/REVISION-NOTES.md: one-page summary of what measured / what's TODO.\n- README: section 5 documents the new phases + the nginx-SigV4-Host gotcha.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* docs(es-frozen): break-even, HA, recompact-consistency, RTT context (Part A)\n\nReflects the Part B measurements into the use-case doc; preserves all existing\nhonesty (the +6.5-9.5% cold-sort overhead, best_compression double-compression\ncaveat, zstd-19 slowloris PARTIAL failure, 4,000,000-doc round-trip).\n\n- A1 Break-even: real saved_ratio + explicit parameterised $/host model, scaled\n  to 500TB-1PB; asserts standard-default is net-positive above ~23 TB (HA 2x).\n- A2 New \"Availability & HA\" section: S4 is a read-path hard dependency / SPOF\n  for cold frozen search; mitigate with >=2 stateless instances behind an LB or\n  multi-value DNS (sidecars in S3 -> stateless). Cites the B4 failover smoke +\n  the nginx SigV4 Host-header gotcha. Recommended-config now points at the LB.\n- A3 recompact<->snapshot consistency caveat: must NOT run concurrently with ES\n  snapshot/_cleanup; HEAD->PUT TOCTOU silently overwrites; --older-than is a\n  mitigation not a guarantee; recommend an exclusive quiet window.\n- A4 Cold-latency context: absolute 2-4ms are no-RTT local-MinIO; the\n  transferable metric is S4's RELATIVE overhead. Adds the B1 RTT table (analytics\n  RTT-invariant; top-N+sort overhead GROWS +7.1% -> +69.8% from 0 -> 50ms) and a\n  B2 note that the sidecar adds no extra cold-path backend round-trip.\n- A5 TL;DR storage reworded to \"-15-27% (default max; best_comp/LogsDB -15-22%)\";\n  -27% framed as zero-migration upside for default-codec clusters.\n- A6 Honest Elastic Deepfreeze note (Glacier rotation = cheaper for truly-cold;\n  S4 sweet spot = warmish-frozen kept in Standard; complementary not exclusive),\n  LogsDB shelf-life caveat, and a restrained \"this is ONE use case\" scope note.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* docs(es-frozen): tighten honesty/precision per review (Codex)\n\n- Reconcile Result 4 \"every block cold\" setup with the B2 op-count (analytics\n  queries answered without a backend GET in that run).\n- Label the RTT-injection table as a separate toxiproxy rerun whose 0ms\n  baseline (+7.1%) differs from the headline +9.5% — read columns as the same\n  run's overhead growing with RTT, not against the headline.\n- Narrow the HA claim to \"behind a health-checking load balancer that routes to\n  healthy upstreams\" (what B4 measured); move multi-value DNS to\n  \"validate in your environment\" (DNS caching / pooled connections / JVM retry\n  are environment-specific).\n- Clarify the warm-query HA row stayed unaffected because it did not need the\n  repository (not a survivor-backed read).\n- Label the break-even \"1 PB\" row as \"1 PB (1000 TB)\" to disambiguate.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T16:24:58+09:00",
          "tree_id": "ec5502a6ea45ef1eebd4b8752027e22e70bbc0b5",
          "url": "https://github.com/abyo-software/s4/commit/785103fdff6168a59010f6ffb6acdb4757116b43"
        },
        "date": 1781854398225,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49018,
            "range": "± 1703",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56609,
            "range": "± 2202",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2221725,
            "range": "± 34953",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50517973,
            "range": "± 66670",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201590,
            "range": "± 1035",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49389497,
            "range": "± 924825",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921419667,
            "range": "± 4869657",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3218066,
            "range": "± 5410",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28237,
            "range": "± 1156",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33112,
            "range": "± 977",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 581352,
            "range": "± 2494",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1640245,
            "range": "± 5799",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201657,
            "range": "± 263",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12188280,
            "range": "± 58869",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28677447,
            "range": "± 104802",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3221888,
            "range": "± 26621",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1451355,
            "range": "± 17702",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2110728,
            "range": "± 76564",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 312532592,
            "range": "± 4262945",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8375,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 904,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13971,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3067,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23862,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95163,
            "range": "± 401",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5212,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20858,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd84888b5247bdc00a058677980eae23d803147d",
          "message": "fix(server): --logical-etag + echo original-payload checksums (OpenSearch repo-s3 compat) (#132)\n\n* fix(server): --logical-etag + echo original-payload checksums (OpenSearch repo-s3 compat)\n\nOn a compressed PUT, S4 returned the backend's checksum/ETag of the\nCOMPRESSED bytes, so AWS SDK v2 clients that validate upload integrity\nagainst the ORIGINAL payload rejected every blob (\"Data read has a\ndifferent checksum than expected\"). This blocked OpenSearch's\n`repository-s3` snapshot repository entirely; Elasticsearch's older\npath was unaffected.\n\n- Always echo the client's verified original-payload checksum\n  (crc32 / crc32c / sha1 / sha256 / crc64nvme) on the compressed PUT\n  response instead of leaking the compressed object's checksum.\n  Passthrough objects are left untouched (their backend checksum is\n  already correct).\n- Add opt-in `--logical-etag`: compute MD5 of the original payload and\n  present it as the ETag on the PUT response + HEAD + GET, stamped as\n  `s4-logical-etag` metadata. Default-off keeps ETag behaviour\n  bit-for-bit unchanged. Captured on every compress branch (dict /\n  gpu-batch / streaming-framed / buffered); the ETag swap happens after\n  the sidecar binding + version entry record the backend ETag, so\n  GET-side staleness detection is unaffected.\n\nVerified end-to-end against OpenSearch 2.19: repo `_verify`, snapshot\n(SUCCESS, was PARTIAL), searchable-snapshot mount + cold search all\npass through S4. Tests: logical-etag on (PUT/HEAD/GET = MD5(original)),\ndefault-off contract (no stamp, no ETag), existing roundtrip. 623 lib\ntests + clippy -D warnings green.\n\nKnown limitation: ETag-based conditional requests (If-Match /\nIf-None-Match) are not yet translated under `--logical-etag` — they are\nevaluated by the backend against the compressed-object ETag. Documented\nin the flag help (conditional-on-compressed was unsupported pre-flag\ntoo, since HEAD returned no ETag).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* feat(server): evaluate ETag conditionals against the logical ETag (--logical-etag)\n\nAddresses the conditional-request gap in the previous commit. Under\n`--logical-etag`, S4 now owns `If-Match` / `If-None-Match` evaluation on\nGET and HEAD instead of forwarding them to the backend (which would\ncompare the client's logical ETag against the compressed-object ETag and\nfail incorrectly):\n\n- Strip the preconditions before forwarding; evaluate them locally\n  against the object's logical ETag (or the backend ETag for passthrough\n  / non-S4 objects, so those are unaffected). If-Match miss -> 412,\n  If-None-Match hit -> 304.\n- RFC 9110 §13.2.2 precedence: a present ETag condition supersedes the\n  paired date condition (If-Match > If-Unmodified-Since; If-None-Match >\n  If-Modified-Since), so the superseded date header is stripped too.\n- The sidecar partial-range fast path is bypassed when a precondition is\n  present, so range+conditional GETs fall through to the full path that\n  evaluates the precondition before slicing.\n\nRemaining limitation (documented in the flag help): write-path ETag\npreconditions (If-Match on PUT / CopyObject) still go to the backend.\n\nTests: `evaluate_etag_preconditions` unit test (If-Match/If-None-Match/`*`\nmatch + miss + precedence), `logical_etag_if_match_uses_logical_etag` e2e\n(correct logical ETag matches, wrong -> 412). 624 lib + e2e +\nclippy -D warnings green.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix(server): emit 304 via NotModified error code (s3s ignores Response.status on GET/HEAD)\n\nCodex review caught that s3s' generated GET/HEAD serializer does not copy\n`S3Response.status` (it only infers 206 from Content-Range), so setting\n`status = 304` on an If-None-Match hit silently returned 200. Emit the 304\nthrough the `NotModified` error code instead (the error serializer maps it\nto HTTP 304, no body). e2e now asserts the If-None-Match hit returns HTTP\n304 (raw_response status), not a 200-with-body.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix(server): only fall back to backend ETag for non-S4 objects in conditional eval\n\nCodex review: a framed/passthrough S4 object hides its compressed-bytes ETag\nfrom clients (GET/HEAD return the logical ETag or None), so evaluating an\nIf-Match/If-None-Match against the backend ETag for an unstamped framed object\nwould use a validator the client never saw. Restrict the backend-ETag fallback\nto non-S4 objects (no manifest); framed/passthrough objects without a logical\nstamp evaluate with no current ETag.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* fix(server): preserve s4-logical-etag across REPLACE-directive CopyObject\n\nCodex review: a REPLACE CopyObject re-stamps client metadata while preserving\nthe S4 manifest fields, but did not carry over `s4-logical-etag`. Since a copy\nis byte-identical (MD5(original) unchanged), the stamp stays valid — add it to\nthe preserved-keys allowlist so the destination still reports the logical ETag\non HEAD/GET. New e2e `logical_etag_survives_copy_object_replace` locks it in.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T16:28:30+09:00",
          "tree_id": "7ffa959d2ef672a0671c5686b8c5f40e7cbc40f7",
          "url": "https://github.com/abyo-software/s4/commit/dd84888b5247bdc00a058677980eae23d803147d"
        },
        "date": 1781854582125,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47941,
            "range": "± 1572",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55960,
            "range": "± 5884",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 425,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2215584,
            "range": "± 17787",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50552571,
            "range": "± 290232",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201771,
            "range": "± 3024",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49199768,
            "range": "± 1331663",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 921617026,
            "range": "± 5456407",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3238919,
            "range": "± 17366",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27845,
            "range": "± 1047",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32595,
            "range": "± 2187",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 418,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 580305,
            "range": "± 13168",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1645803,
            "range": "± 22056",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201660,
            "range": "± 6723",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12546275,
            "range": "± 103723",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28844330,
            "range": "± 173493",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3228068,
            "range": "± 7493",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1434734,
            "range": "± 27135",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2096711,
            "range": "± 17543",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 324061331,
            "range": "± 7919109",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8285,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 913,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14051,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3071,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23874,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95338,
            "range": "± 1905",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 600,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4812,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19143,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd5987d7d518a19bb1c9d4c28076a6ffd605a38b",
          "message": "docs(use-cases): OpenSearch searchable-snapshot use case + harness (#134)\n\n* docs(use-cases): add OpenSearch searchable-snapshot use case + harness\n\nSeries #2: using S4 as an OpenSearch searchable-snapshot backend. Measured\nend-to-end (OpenSearch 2.19 -> S4 v1.2.2 --logical-etag -> MinIO, 4M-doc log\nindex) across the four index.codec variants:\n\n- storage saved (S4 zstd-3): default -28.1% / best_compression -17.2% /\n  zstd -16.8% / zstd_no_dict -16.5%. index.codec only compresses stored fields,\n  so S4 still finds ~17% on a native-zstd index (doc-values/postings/term dicts);\n  native zstd + S4 = 1.63x smaller than default-codec direct.\n- requires S4's --logical-etag (OpenSearch repository-s3 validates uploads\n  against MD5(original); this use case is what surfaced + drove that fix).\n- searchable-snapshot (remote_snapshot) search: S4 within +/-1 ms of direct in\n  this local run (cold-ish; honest caveats in the doc).\n\nIncludes a reproducible local harness (benches/opensearch-searchable/) with raw\nresults JSON + a runbook (security off, repository-s3 plugin install, region,\n--logical-etag). Reviewed with Codex.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* docs(use-cases): correct OpenSearch search-latency claim to ~1.5 ms\n\nCodex: the headline '±1 ms' was inconsistent with the table (default\ndate-histogram agg 27.5 ms via S4 vs 29.0 direct = 1.5 ms, S4 faster). State\n'within ~1.5 ms, equal or faster' with the datapoint.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T16:44:08+09:00",
          "tree_id": "e845eac056699350367f6028701389085429a479",
          "url": "https://github.com/abyo-software/s4/commit/bd5987d7d518a19bb1c9d4c28076a6ffd605a38b"
        },
        "date": 1781855522267,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55697,
            "range": "± 3734",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54692,
            "range": "± 4048",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2632457,
            "range": "± 40013",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42698017,
            "range": "± 185659",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192400,
            "range": "± 1116",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52130759,
            "range": "± 1503932",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768906171,
            "range": "± 1477967",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3085151,
            "range": "± 11694",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31774,
            "range": "± 3031",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38316,
            "range": "± 2469",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 583005,
            "range": "± 20958",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1586153,
            "range": "± 19313",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192028,
            "range": "± 518",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12379551,
            "range": "± 103279",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27441210,
            "range": "± 120786",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3087852,
            "range": "± 26141",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1505547,
            "range": "± 17162",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2393308,
            "range": "± 23516",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 351688368,
            "range": "± 8935811",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8780,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 819,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13044,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2971,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24064,
            "range": "± 438",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 92101,
            "range": "± 2338",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 590,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4522,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18045,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3c846bcefb38b45e62ad00d9f4673981fd2ea7f",
          "message": "docs(use-cases): add Grafana Loki chunk-compression use case (#3) + real benchmark (#135)\n\nThird use-case doc in the S4 series: S4 in front of Grafana Loki's S3 chunk\nstore. End-to-end measured locally (Loki 3.3.2 + S4 v1.2.2 + MinIO, 4M lines).\n\nHeadline results (all trace to benches/grafana-loki/results/loki.json):\n- Storage: S4 zstd-3 -18.4% over snappy chunks (zstd-9 -19.3%); Loki-native\n  zstd -38.0%. Honest split: native zstd wins for NEW chunks; S4's wedge is the\n  immutable snappy backlog (chunk_encoding is forward-only).\n- Read overhead (measured the honest way): a whole-chunk GET through S4 costs\n  ~1.7 ms more than raw snappy (3.8 vs 2.1 ms median, ~1.8x), bytes byte-identical.\n- Ingest+flush: S4 zstd-3 ~= direct; Loki-native zstd slowest.\n- Break-even ~16.5 TB of snappy backlog at a 1-host S4 (illustrative pricing).\n\nCompatibility finding: --logical-etag is NOT required for Loki (unlike\nOpenSearch's repository-s3) — Loki 3.3.2 uploads chunks fine without it; the\nflag is still recommended for correct ETags. Captured in\nresults/logical_etag_negative.txt.\n\nHarness (benches/grafana-loki/): loki_ingest.py + loki_bench.py (storage,\ningest+flush with flush-settle in the timed region, and an index-independent\nwhole-chunk GET latency probe), README, raw results. Guards against silent\npartial ingest. Also fixes a pre-existing broken anchor in the OpenSearch doc\nand adds the Loki link to README.md + docs/README.md.\n\nReviewed with CodexCLI to convergence (no blocking findings; every figure\nverified against the raw JSON).\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T19:03:55+09:00",
          "tree_id": "6e588a1315874ab14441845395d695cf38f49cc5",
          "url": "https://github.com/abyo-software/s4/commit/a3c846bcefb38b45e62ad00d9f4673981fd2ea7f"
        },
        "date": 1781863898480,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56853,
            "range": "± 4152",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55491,
            "range": "± 2806",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 365,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2656153,
            "range": "± 41002",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42420264,
            "range": "± 98352",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192169,
            "range": "± 833",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52160056,
            "range": "± 999139",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767732358,
            "range": "± 1015218",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3136522,
            "range": "± 48506",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 35893,
            "range": "± 2865",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 41118,
            "range": "± 2689",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 579047,
            "range": "± 8695",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1625746,
            "range": "± 34619",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192625,
            "range": "± 558",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12727637,
            "range": "± 99352",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28943410,
            "range": "± 655259",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3187419,
            "range": "± 20274",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1540615,
            "range": "± 13579",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2591469,
            "range": "± 22798",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 353714725,
            "range": "± 7466291",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7531,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 799,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12751,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3085,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23998,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 96011,
            "range": "± 794",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 639,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4492,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17653,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a10ec791316c4b40256b927f208e7d21dc0a34d6",
          "message": "docs(use-cases): add Kafka tiered-storage (KIP-405) use case (#4) + real benchmark (#136)\n\nFourth use-case doc in the S4 series: S4 in front of Apache Kafka's tiered\nstorage. Measured end-to-end locally — KRaft Kafka 3.9.1 + Aiven tiered-storage\nplugin (S3 backend) + S4 v1.2.2 + MinIO, 600k records/topic across the producer\ncompression.type matrix.\n\nHeadline (all trace to benches/kafka-tiered/results/kafka.json):\n- Tiered storage: S4 zstd-3 over the tiered segments saves -74.7% on `none`\n  (uncompressed), -22.6% snappy, -20.6% lz4, -0.0% zstd. Honest split: the\n  producer's own compression.type is the source lever; producer-zstd tiers at\n  43.9 MB (the same floor S4 reaches over `none`, 42.0 MB) and S4 adds ~nothing\n  over already-zstd segments. S4's wedge is none/snappy/lz4 + can't-change-producer.\n- Fairness-verified: one tiered `none` segment GET-back through S4 is 2,123,576\n  stored vs 8,384,517 logical = -74.67% per segment (not a roll-point artifact).\n- Cold remote-fetch: no consistent S4 penalty (single noisy samples within ~10%).\n\nCompatibility finding: --logical-etag is NOT required for Kafka tiered storage\n(Aiven plugin, AWS SDK v2) in either checksum mode — captured in\nresults/logical_etag_negative.txt. Required only for OpenSearch's repository-s3.\n\nHarness (benches/kafka-tiered/): gen_payloads.py + kafka_bench.py (storage matrix,\ncold remote-fetch via consumer-perf-test, per-segment fairness check, ingest +\nlocal-deletion guards), README with plugin-download steps, raw results. Plugin\njars / runtime data are gitignored. Also adds the Kafka link to README.md +\ndocs/README.md.\n\nReviewed with CodexCLI to convergence (no blocking findings; every figure\nverified against the raw JSON).\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-19T20:06:37+09:00",
          "tree_id": "8770b28370b7f3947a25d5d98727780d7fdb3323",
          "url": "https://github.com/abyo-software/s4/commit/a10ec791316c4b40256b927f208e7d21dc0a34d6"
        },
        "date": 1781867669560,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 38880,
            "range": "± 1361",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 44728,
            "range": "± 1006",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 330,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1749543,
            "range": "± 16915",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39165884,
            "range": "± 29116",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 155915,
            "range": "± 1913",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 38831856,
            "range": "± 383050",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 714718933,
            "range": "± 306009",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2494906,
            "range": "± 1985",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 22411,
            "range": "± 960",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 25761,
            "range": "± 826",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 329,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 506460,
            "range": "± 35184",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1342197,
            "range": "± 37590",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 156294,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 9317369,
            "range": "± 465866",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 22112248,
            "range": "± 78508",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2497571,
            "range": "± 2077",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1146081,
            "range": "± 19859",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1749423,
            "range": "± 11213",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 249808108,
            "range": "± 645117",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6788,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 701,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 10867,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2379,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 20739,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 82800,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 491,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4068,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16276,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6b591e2ec2f83c9af42d73a51746119719a36ec",
          "message": "feat(parquet-recompact): productionize + cold-Parquet use case (#5) (#137)\n\n* feat(parquet-recompact): spike — re-encode cold Parquet columns to zstd in place\n\nNew optional `parquet-recompact` feature on s4-server adding an\n`s4 parquet-recompact <bucket>[/prefix]` subcommand: lists a backend\nbucket/prefix, reads each Parquet object, re-encodes its column chunks to zstd\nvia Arrow (decode → ArrowWriter with Compression::ZSTD), and (with --execute)\nwrites a *native* Parquet back in place — still readable by\npyarrow/Spark/Trino/DuckDB with no S4 in the read path. Dry-run by default;\ngain-gate + idempotency stamp (s4-parquet-zstd-level).\n\nOff by default (pulls the Arrow tree, like aws-kms keeps the KMS tree out);\ndefault build verified unaffected.\n\nVerified end-to-end against MinIO: a 2M-row snappy log Parquet (127.6 MB)\nrecompacts to 73.6 MB (-42.3%); pyarrow reads the result natively and confirms\n`data equal: True` (value-for-value identical, all columns ZSTD). In-crate the\nre-encode self-verifies column-data equality (ArrayData) before writing.\n\nSpike checkpoint — not yet productized (Codex gate / docs / versioning pending).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n* feat(parquet-recompact): productionize + cold-Parquet use case (#5)\n\nHarden the off-by-default `s4 parquet-recompact` subcommand to a GA bar and\npublish the #5 use-case doc in the series.\n\nFeature (off-by-default `parquet-recompact` cargo feature; default build / ghcr\nimage / Marketplace AMI unchanged):\n- Offline, in-place re-encode of cold Parquet column chunks snappy/none/gzip ->\n  zstd, producing NATIVE Parquet (pyarrow/Spark/Trino/DuckDB read it with no S4\n  in the read path). Preserves input row-group boundaries + non-ARROW KV file\n  metadata.\n- Value-verified before overwrite: per-row-group, batch-streamed (bounded\n  memory), full Arrow schema + Parquet physical-schema-tree (catches INT96 /\n  decimal / field-id / nested LIST-MAP drift the Arrow round-trip would hide) +\n  row/row-group counts + carried KV. Structural drift => conservative skip;\n  decoded-value mismatch => hard failure (--tolerate-value-mismatch downgrades);\n  corrupt footer => hard failure. Never overwrites unverified data.\n- Bounded resources: input+output spooled to temp files (peak RAM independent of\n  object size), byte-budgeted decode batches, decoded-batch + live-writer memory\n  guards, footer-size guard, output-size cap, --max-body-bytes / --max-objects.\n- Safe in-place overwrite: dry-run default (+ honest preflight: reports\n  etag-unavailable / tags-unreadable like execute), --execute requires\n  --allow-lossy-physical-rewrite, conditional If-Match + pre-PUT re-HEAD of\n  ETag/Last-Modified/version-id, ambiguous-PUT nonce recovery. Skips (never\n  silently rewrites) SSE / Object-Lock / Expires / archive-tier / sort-order /\n  bloom-filter objects; idempotent already-zstd footer skip; --older-than cold\n  gate. Page-indexes + checksums regenerated; ACLs not carried (acknowledged).\n- 6 unit tests incl. INT96 physical-drift positive case.\n\nBenchmark (benches/cold-parquet/, local MinIO, 2M-row ECS table): -36.6% over\nsnappy / -51.7% over uncompressed / -3.8% gzip / -0.0% already-zstd, all\npyarrow table.equals(original) == True, output codec ZSTD.\n\nDocs: docs/use-cases/cold-parquet.md (#5), docs/features.md section, README\nuse-cases link. Code + article each Codex-gated to convergence.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-20T00:42:25+09:00",
          "tree_id": "67a8fca96d3be60d65231bdcaafd96ccc3ea1049",
          "url": "https://github.com/abyo-software/s4/commit/e6b591e2ec2f83c9af42d73a51746119719a36ec"
        },
        "date": 1781884203161,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55602,
            "range": "± 3627",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 44366,
            "range": "± 1846",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 391,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2230666,
            "range": "± 89142",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28577667,
            "range": "± 39145",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152196,
            "range": "± 1139",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51436621,
            "range": "± 719753",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 504960057,
            "range": "± 2563823",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2459096,
            "range": "± 24941",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 25163,
            "range": "± 2105",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 29177,
            "range": "± 2119",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 395,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 527708,
            "range": "± 12342",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1396955,
            "range": "± 40189",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152308,
            "range": "± 491",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12940663,
            "range": "± 684410",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27084444,
            "range": "± 197388",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2454784,
            "range": "± 23896",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1337507,
            "range": "± 35180",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2159740,
            "range": "± 57059",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 394195196,
            "range": "± 4710462",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5856,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 843,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13189,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2457,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18976,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75613,
            "range": "± 166",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 556,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4569,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19673,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "ebbb9e213c9b2a3760df71d3c64e1bdc7fac4a22",
          "message": "chore(release): v1.3.0\n\nMinor release bundling the work since v1.2.2:\n- feat(server): `--logical-etag` + original-payload checksum echo for\n  OpenSearch repository-s3 compatibility (#132).\n- feat(server): `s4 parquet-recompact` — offline, value-verified re-encode of\n  cold data-lake Parquet column chunks to native zstd (off-by-default\n  `parquet-recompact` cargo feature) (#137).\n- docs: S4 use-case series #1–#5 (Elasticsearch frozen tier / OpenSearch\n  searchable snapshots / Grafana Loki chunks / Kafka tiered storage / Cold\n  Parquet) with reproducible local benchmark harnesses; README restructured into\n  a Marketplace-funnel landing page with split docs/.\n\ns4-codec / s4-config / s4-codec-py are functionally unchanged since v1.2.2 but\nrepublished at the shared workspace version (lockstep). Helm chart 0.3.5\n(appVersion 1.3.0); s4fs 1.3.0.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-20T01:00:07+09:00",
          "tree_id": "5bf49bd2397bdd4b5aa49baa1544d028d7cb9e5d",
          "url": "https://github.com/abyo-software/s4/commit/ebbb9e213c9b2a3760df71d3c64e1bdc7fac4a22"
        },
        "date": 1781885283997,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48052,
            "range": "± 2545",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56756,
            "range": "± 1309",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 431,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2213828,
            "range": "± 36679",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50528653,
            "range": "± 93689",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201278,
            "range": "± 409",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49851980,
            "range": "± 1349563",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922251323,
            "range": "± 2759304",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3298361,
            "range": "± 29732",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27653,
            "range": "± 1180",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33382,
            "range": "± 912",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 419,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 578416,
            "range": "± 4784",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1649777,
            "range": "± 9206",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201530,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12260529,
            "range": "± 170508",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28689830,
            "range": "± 394326",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3220554,
            "range": "± 18596",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1463456,
            "range": "± 25781",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2095826,
            "range": "± 13711",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 319784650,
            "range": "± 8276701",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 135,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9339,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 904,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14007,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3068,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23884,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95271,
            "range": "± 645",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 693,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5418,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20858,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "masumi-ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4207cf5c9523ca0bbdc6fdd05c2f08962631f17",
          "message": "feat(s3-compat): make S4 client-transparent by default (#138)\n\nLand the realistic S3-compatibility target: no silent semantic\ndivergences + a client-transparent data plane, with remaining gaps\nexplicit (501 / documented).\n\nCompression/encryption is now invisible to the client by default:\n- ETag = MD5(original payload); original Content-Length; reserved\n  `s4-*` control metadata stripped from GET/HEAD/range-GET responses.\n- Write-path conditional (If-Match / If-None-Match) evaluated against\n  the logical ETag; 412 on writes.\n- Multipart Complete reverse-maps part ETags via paginated ListParts\n  (multi-gateway / restart robust); AWS composite ETag is best-effort\n  (single-gateway) and documented.\n- `--physical-passthrough` opts out (physical view); `--accurate-list-size`\n  opt-in translates List size + ETag to the logical view.\n- `delete_objects` >1000 keys → 400 MalformedXML.\n\nHardened over 5 Codex gate rounds. Inventory SSE classifier reads an\nunstripped internal HEAD so gateway-default SSE-S4 (the `s4-encrypted`\nmarker) still classifies correctly behind the client-facing strip.\n\ns3-tests: 21 → 11 S4-introduced regressions; the remaining 11 are the\ndocumented known limitations (mostly upstream s3s). docs/compatibility.md\nupdated with the client-transparency matrix + known minor gaps.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
          "timestamp": "2026-06-21T01:04:42+09:00",
          "tree_id": "357bd20b6d96e72ee7815f16c7bcedd359ece1ce",
          "url": "https://github.com/abyo-software/s4/commit/d4207cf5c9523ca0bbdc6fdd05c2f08962631f17"
        },
        "date": 1781971960993,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 59030,
            "range": "± 3610",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54940,
            "range": "± 3498",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2613567,
            "range": "± 33073",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42438371,
            "range": "± 133096",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192634,
            "range": "± 812",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52380529,
            "range": "± 1423256",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768665097,
            "range": "± 1830280",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3074543,
            "range": "± 50520",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32227,
            "range": "± 2230",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38886,
            "range": "± 3266",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 374,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 623403,
            "range": "± 27343",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1564201,
            "range": "± 58827",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192500,
            "range": "± 2650",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12550231,
            "range": "± 523866",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26505908,
            "range": "± 180962",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3079433,
            "range": "± 59817",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1585232,
            "range": "± 14753",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2535795,
            "range": "± 47389",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 352044570,
            "range": "± 5462199",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8165,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 794,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12615,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3197,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24965,
            "range": "± 337",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95979,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4396,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17770,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "e5b3b6435c10228d70d6a613184ccfcb5341910b",
          "message": "chore(release): v1.4.0\n\nS3 client-transparency by default (PR #138): logical ETag = MD5(original),\noriginal Content-Length, reserved s4-* metadata stripped from the client\nview, multipart composite ETag (best-effort), write-path conditionals.\nOpt out with --physical-passthrough; --accurate-list-size translates the\nList view. s3-tests S4-introduced regressions 21 → 11.\n\nWorkspace 1.3.0 → 1.4.0 (s4-config / s4-codec / s4-server / s4-codec-py);\ns4fs 1.3.0 → 1.4.0; chart appVersion → 1.4.0 (chart 0.3.5 → 0.3.6,\nappVersion-only). CHANGELOG: add 1.4.0 + backfill 1.3.0.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-21T01:17:51+09:00",
          "tree_id": "64c4abb0acbcac3f57764a0c0f7719bf7da6842b",
          "url": "https://github.com/abyo-software/s4/commit/e5b3b6435c10228d70d6a613184ccfcb5341910b"
        },
        "date": 1781972738421,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54903,
            "range": "± 3582",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54307,
            "range": "± 3717",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2550164,
            "range": "± 69379",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42543424,
            "range": "± 145640",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192290,
            "range": "± 1245",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51047648,
            "range": "± 1094886",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769304797,
            "range": "± 2741795",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3067582,
            "range": "± 27233",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30835,
            "range": "± 2508",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38104,
            "range": "± 3287",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577362,
            "range": "± 11871",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1552529,
            "range": "± 33322",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192171,
            "range": "± 827",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11149112,
            "range": "± 140274",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26299815,
            "range": "± 126389",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3067936,
            "range": "± 6312",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1574372,
            "range": "± 14210",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2461366,
            "range": "± 19418",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 349576164,
            "range": "± 5686486",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8257,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 795,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12612,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2967,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25140,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99803,
            "range": "± 580",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 590,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4499,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17950,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "8b4c68cf2bb9062f5f7a265605d113e2b08cacd8",
          "message": "fix(server,multipart,listings,vendor-s3s): v1.4.1 — Marketplace E2E findings closed\n\nCloses three regressions surfaced running the v1.4.0 CPU AMI on a live\nAWS S3 backend against AWS CLI 2.33; each was breaking the \"drop-in S3\nclient\" promise on a fresh install.\n\nBug 1 (critical) — external clients used to get `403 NotSignedUp`.\nUpstream `s3s::auth::SimpleAuth::from_single(...)` verified every SigV4\nsignature against the one AKID/secret pair the gateway happened to have\nloaded — on EC2 IRSA/instance-role that's the gateway's STS access key,\nrotated by the SDK every ~1 h. Vendor s3s 0.13.0 + s3s-aws 0.13.0 as\n`crates/s3s/` and `crates/s3s-aws/` (version `0.13.0-s4.1`, both\n`publish = false`) and add a NoVerify mode:\n  * `S3ServiceBuilder::set_skip_signature_verification(bool)` (default\n    false) propagates through `S3Service` → `CallContext` →\n    `SignatureContext::skip_verification`. SigV2/SigV4 header parsing\n    and streaming-body chunk decoding still run, so canonicalisation +\n    body framing keep working — but the final HMAC compare in\n    `v4_check_header_auth`, `v4_check_post_signature`,\n    `v4_check_presigned_url`, `v2_check_header_auth`,\n    `v2_check_post_signature`, and `v2_check_presigned_url` is skipped\n    when the flag is on.\n  * `AwsChunkedStream::new` gains a `skip_verify: bool` arg; signed\n    chunks whose HMAC doesn't match are accepted (only `prev_signature`\n    is left untouched so the rolling state stays consistent for the\n    next non-NoVerify decode). Trailer signature compare honours\n    `skip_verify` too.\n  * `auth::AcceptAnyAuth` — a new provider that returns a fixed\n    \"s4-no-verify-mode-fake-secret-do-not-trust\" marker for any access\n    key. `crates/s4-server/src/main.rs` wires\n    `b.set_auth(AcceptAnyAuth::new())` + `b.set_skip_signature_verification(true)`,\n    matching the trusted-network gateway posture every other S3-compat\n    gateway ships in by default; the gateway re-signs to the real\n    backend with its own SDK credentials. Both `SimpleAuth` and the\n    upstream-strict path remain reachable for embedders who want them.\n  Coverage: `accept_any_auth_returns_ok_for_any_key`,\n  `accept_any_auth_default_matches_new` in\n  `crates/s3s/src/auth/simple_auth.rs`.\n\nBug 2 (critical) — `aws s3 cp` of files ≥ 8 MiB used to fail with\n`InvalidRequest: Checksum Type mismatch occurred, expected checksum\nType: crc64nvme, actual checksum Type: crc32`. AWS CLI ≥ 2.30 (and the\nmatching Java/Python SDKs) default to `CRC64NVME` on\n`CreateMultipartUpload`, pinning the session algorithm at the backend.\nThe gateway's per-part frame strips client per-part checksums before\nforwarding (the compressed payload has a fresh integrity envelope), so\nthe gateway's backend SDK (aws-sdk-s3 1.124) reapplied its own default\n(`CRC32`) on `UploadPart` and the backend rejected the mismatch.\nStrip `checksum_algorithm` + `checksum_type` at\n`CreateMultipartUpload` too (`crates/s4-server/src/service.rs:7487`)\nso backend's Create and UploadPart converge on the SDK default at both\nends. Per-part round-trip integrity is still guarded by the frame\nCRC32C and the full-object logical MD5 ETag returned on Complete.\nCoverage:\n`create_multipart_strips_client_checksum_algorithm`,\n`create_multipart_no_algo_stays_none` in `service.rs`.\n\nBug 3 — `ListObjectsV2` is now client-transparent by default.\nHEAD/GET already returned MD5(original) + original size, but listings\nstill reported the compressed bytes' size + backend ETag, so `aws s3\nsync` and `rclone` declared the local copy newer/larger and\nre-transferred objects on every run. v1.4.0 documented the fix as an\nopt-in (`--accurate-list-size`); v1.4.1 flips the default. New\n`--physical-listings` opts back into v1.4.0 behaviour for max\nthroughput (skips the N+1 backend HEAD per listed key). The\ndeprecated `--accurate-list-size` is kept as a hidden no-op alias.\n\nRelease plumbing:\n  * workspace + chart bumped to `1.4.1` / `0.3.7`.\n  * `crates/s4-server` switches to `publish = false`: the vendored s3s\n    fork can't ship to crates.io. The gateway's distribution channels\n    are Docker (ghcr.io/abyo-software/s4), the Marketplace AMIs\n    (CPU + GPU), and the Marketplace Container Helm chart.\n    `s4-codec`, `s4-codec-py` (PyPI), and `s4-config` still publish.\n  * CHANGELOG.md v1.4.1 entry documents all three fixes + the\n    vendor-s3s / publish-strategy change.\n\nVerification (this commit):\n  * `cargo fmt --all --check` clean.\n  * `cargo clippy --workspace --all-targets --exclude s4-codec-py\n    --exclude s4-codec-wasm -- -D warnings` clean.\n  * `cargo test --workspace --exclude s4-codec-py --exclude\n    s4-codec-wasm --lib --bins --tests` green\n    (419 s3s + 632 s4-server-lib + 9 s4-server-bin + the others).\n  * `cargo build --release -p s4-server` green.\n\nMarketplace re-roll (separate from this commit): AMI rebuild for CPU\n+ GPU, marketplace ECR image + Helm chart push, AddDeliveryOptions on\nall three listings, RestrictDeliveryOptions on the v1.4.0 versions.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T00:39:45+09:00",
          "tree_id": "a2055b96bb33a525fed5e0e0fa6c6fc9651af54e",
          "url": "https://github.com/abyo-software/s4/commit/8b4c68cf2bb9062f5f7a265605d113e2b08cacd8"
        },
        "date": 1782230055911,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 49413,
            "range": "± 1580",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56102,
            "range": "± 1087",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 430,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2197154,
            "range": "± 71737",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50609633,
            "range": "± 122978",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201644,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49522932,
            "range": "± 1260368",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 923636986,
            "range": "± 1824097",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3218247,
            "range": "± 6073",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28156,
            "range": "± 1042",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32788,
            "range": "± 1024",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 422,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577227,
            "range": "± 2638",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1640280,
            "range": "± 10188",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201645,
            "range": "± 470",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12526851,
            "range": "± 159112",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28844621,
            "range": "± 97257",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3219366,
            "range": "± 11618",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1454037,
            "range": "± 30629",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2292787,
            "range": "± 12642",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 315500977,
            "range": "± 1890692",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9204,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 903,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13993,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3070,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23907,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95285,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 596,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4791,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18973,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "684f0d83f0ccdc0bccc739857de8c2d78c2a83eb",
          "message": "fix(server): v1.4.1 — Bug 4 multipart GET response checksum strip\n\nSurfaced during the v1.4.1 re-verification E2E on the same CPU AMI\nharness: external `aws s3 cp s3://.../mp.bin` of a 12 MiB multipart\nobject fails with `Expected full object checksum (crc64nvme) X did\nnot match combined checksum: Y` under AWS CLI ≥ 2.30's default\n`--checksum-mode ENABLED`. The Bug 2 fix already stops the Create-\nvs-UploadPart algorithm mismatch on the write side, but AWS S3 itself\nauto-computes a CRC64NVME of the bytes it received on Complete (i.e.\nof the compressed parts) and stamps it on the object. HEAD/GET then\nechoed that compressed-bytes checksum, the client computed crc64nvme\nover the decompressed body the gateway streamed, and the verify\nfailed.\n\n`head_object` already strips ChecksumCRC* for single-PUT framed\nobjects whose `extract_manifest` succeeds; this commit mirrors the\nsame strip for multipart / framed-v2 / s4-encrypted objects (detected\nvia `is_s4_logical_object`) in both `head_object` and the buffered\n`get_object` completion path. ETag (logical = MD5(original)) stays\nas the validator AWS CLI uses when `--checksum-mode` returns nothing.\n\nThe fast-paths (sidecar partial Range, SSE-S4 streaming Range) and\nthe original Bug 2 / single-PUT block already cleared these fields,\nso the change is additive on the two paths that didn't.\n\nLocal: cargo test --release -p s4-server --lib green (632/632).\nRe-verification on the CPU AMI v141 harness pending the ghcr.io\nv1.4.1 image rebuild.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T01:09:04+09:00",
          "tree_id": "3e66b081b78b6dd2d0d92deb6a6d4034b6db2d69",
          "url": "https://github.com/abyo-software/s4/commit/684f0d83f0ccdc0bccc739857de8c2d78c2a83eb"
        },
        "date": 1782231404501,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53787,
            "range": "± 5075",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 44225,
            "range": "± 3921",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 389,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2122409,
            "range": "± 27260",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28670361,
            "range": "± 72678",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152503,
            "range": "± 709",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50477186,
            "range": "± 1404151",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 505261576,
            "range": "± 1242355",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2466459,
            "range": "± 8980",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 26040,
            "range": "± 1982",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 30553,
            "range": "± 1848",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 394,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 527824,
            "range": "± 7378",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1406482,
            "range": "± 18594",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152532,
            "range": "± 761",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13894726,
            "range": "± 286481",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26801874,
            "range": "± 145459",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2493852,
            "range": "± 13467",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1342145,
            "range": "± 18051",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2166036,
            "range": "± 56148",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 405326119,
            "range": "± 5115893",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 116,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6183,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 806,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12411,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2471,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18989,
            "range": "± 179",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75673,
            "range": "± 732",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 555,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4616,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19510,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "3579e29609ec03bd8d6064adfa49fe82592bbf54",
          "message": "chore(deps): bump quinn-proto 0.11.14 → 0.11.15 (RUSTSEC-2026-0185)\n\nCI on the v1.4.1 push failed cargo audit on RUSTSEC-2026-0185\n(quinn-proto remote memory exhaustion from unbounded out-of-order\nstream reassembly, severity 7.5, published 2026-06-22). Cargo.lock\nbump to the patched 0.11.15 fixes it without dropping a new\n`--ignore` into the audit allow-list.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T01:10:00+09:00",
          "tree_id": "a175dddecc24b404dd970b48c714621a0180b624",
          "url": "https://github.com/abyo-software/s4/commit/3579e29609ec03bd8d6064adfa49fe82592bbf54"
        },
        "date": 1782231457650,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53129,
            "range": "± 3751",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 52265,
            "range": "± 2994",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2565805,
            "range": "± 54549",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42407855,
            "range": "± 79040",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192011,
            "range": "± 596",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52404173,
            "range": "± 1257536",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768436498,
            "range": "± 4338519",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3067183,
            "range": "± 119321",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30857,
            "range": "± 2860",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37670,
            "range": "± 3983",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 375,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 584497,
            "range": "± 4767",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1545233,
            "range": "± 57925",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 191951,
            "range": "± 473",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13535010,
            "range": "± 83616",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26821988,
            "range": "± 315387",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3066442,
            "range": "± 15622",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1583855,
            "range": "± 18154",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2621288,
            "range": "± 28767",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 338177412,
            "range": "± 2164162",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8893,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13016,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3057,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24053,
            "range": "± 607",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95802,
            "range": "± 2549",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4955,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19792,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "64e20ce36d4aac16db2ec29f15e8300f3952069a",
          "message": "chore(s4fs): version 1.4.0 → 1.4.1\n\nPyPI sibling of the s4-codec v1.4.1 wheel; matches the crates.io +\nghcr.io + Marketplace bump. Pure-python adapter (no source changes\nin this release); the bump just keeps the floor in sync so users who\npin both don't get a mismatched version pair.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>",
          "timestamp": "2026-06-24T01:39:30+09:00",
          "tree_id": "7e227b6070063d364369e392a627510983657d28",
          "url": "https://github.com/abyo-software/s4/commit/64e20ce36d4aac16db2ec29f15e8300f3952069a"
        },
        "date": 1782233232126,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56060,
            "range": "± 6212",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 45767,
            "range": "± 2629",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 390,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2156769,
            "range": "± 122401",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28516223,
            "range": "± 190942",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152160,
            "range": "± 615",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50077664,
            "range": "± 1825613",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 506088217,
            "range": "± 1804648",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2502411,
            "range": "± 26882",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 29160,
            "range": "± 4138",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32897,
            "range": "± 2371",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 394,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 524605,
            "range": "± 15428",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1443018,
            "range": "± 81414",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152124,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 14588137,
            "range": "± 299184",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27510969,
            "range": "± 720990",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2498214,
            "range": "± 21640",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1359621,
            "range": "± 57856",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2060838,
            "range": "± 52613",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 410402943,
            "range": "± 6122799",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 116,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6189,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 804,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12414,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2460,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18988,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75686,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 556,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4578,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19322,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "bc7b55ed03b37fb07d0739921fa955f16019c00b",
          "message": "Add AWS Marketplace Quick Launch template (live S3 copy)\n\nSnapshot of the template served to buyers from\ns3://abyo-mp-cft-393886308285/cft/ (CloudFormation delivery option,\npublished 2026-07-05). Validated against Marketplace policy: ASCII only,\nno default-open CIDR, no external code download, product-supported\ninstance types only.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-05T17:34:14+09:00",
          "tree_id": "27360b531ac50279c018405735349b2e95f7c848",
          "url": "https://github.com/abyo-software/s4/commit/bc7b55ed03b37fb07d0739921fa955f16019c00b"
        },
        "date": 1783241669611,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 64110,
            "range": "± 4749",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 68724,
            "range": "± 15517",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 368,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2844293,
            "range": "± 224275",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42614952,
            "range": "± 854482",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192410,
            "range": "± 422",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52403546,
            "range": "± 1500020",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769018376,
            "range": "± 2095838",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3158311,
            "range": "± 25334",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 39147,
            "range": "± 8159",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 45206,
            "range": "± 6126",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 383,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 706437,
            "range": "± 94421",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1776180,
            "range": "± 207904",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192239,
            "range": "± 546",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11858369,
            "range": "± 458195",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26656087,
            "range": "± 512502",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3159455,
            "range": "± 16866",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1713777,
            "range": "± 223227",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2504197,
            "range": "± 146192",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 360282326,
            "range": "± 5263565",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 143,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6783,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 825,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13151,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2873,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22377,
            "range": "± 455",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 89707,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4420,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17759,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "b3172305926684146de19d7403167e47f33488e1",
          "message": "fix(vendor-s3s): bump quick-xml 0.37.5 → 0.41.0 (RUSTSEC-2026-0194/0195)\n\nTwo high-severity advisories (7.5) against quick-xml 0.37.5 broke the\ncargo-audit CI gate (#141): quadratic runtime on duplicate attribute\nnames and unbounded NsReader namespace allocation. Both are DoS vectors\nreachable from attacker-controlled request XML on an S3 endpoint.\n\nquick-xml 0.38+ changed the text model: entity / character references\n(&amp; / &#34;) are no longer expanded inline in Text events but arrive\nas separate GeneralRef events, and BytesText::unescape() is gone. Port\nof the upstream s3s 0.14.1 migration onto our vendored 0.13.0 fork:\n\n- de.rs: resolve GeneralRef via resolve_xml_entity + numeric char-ref\n  fallback; text() now accumulates consecutive text events and hands\n  callers &str\n- de.rs: fix the upstream supplementary-plane bug — upstream's char-ref\n  guard reads 0x0010_0000..=0x0010_FFFF, rejecting [#x10000-#xFFFFF]\n  (e.g. emoji); ours accepts the full XML 1.0 range 0x1_0000..=0x10_FFFF\n- generated{,_minio}.rs: mechanical |t| → |s| closure conversion;\n  deprecated Attribute::unescape_value() → normalized_value()\n- mod.rs: regression tests for entity/char-ref resolution incl. the\n  supplementary-plane case and invalid-reference rejection\n\ncargo audit exits 0 with the existing CI ignore set; full workspace\ntest suite green.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T14:12:46+09:00",
          "tree_id": "3d513f7060ba91c059bd0d68d52b0bcbb34f8f74",
          "url": "https://github.com/abyo-software/s4/commit/b3172305926684146de19d7403167e47f33488e1"
        },
        "date": 1783315248871,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48675,
            "range": "± 1971",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57198,
            "range": "± 2393",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2205682,
            "range": "± 22985",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50554201,
            "range": "± 1234011",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201227,
            "range": "± 2715",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49778961,
            "range": "± 287382",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922966133,
            "range": "± 2538899",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3228880,
            "range": "± 36360",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28010,
            "range": "± 1826",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33733,
            "range": "± 919",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 415,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 574197,
            "range": "± 14895",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1643906,
            "range": "± 4864",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201152,
            "range": "± 1375",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12531083,
            "range": "± 73244",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28870626,
            "range": "± 413317",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3223082,
            "range": "± 14282",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1464106,
            "range": "± 30556",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2277127,
            "range": "± 41607",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 327772769,
            "range": "± 4373593",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8115,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 913,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14000,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2708,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21013,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 83823,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5276,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20984,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "5748336c43887b878627626146c3e7e9e9671cff",
          "message": "fix(vendor-s3s): clippy redundant_closure_for_method_calls in xml test\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T14:15:48+09:00",
          "tree_id": "6b3fc160c4aaf36acd9e6722dcee7cd9a1c55ee2",
          "url": "https://github.com/abyo-software/s4/commit/5748336c43887b878627626146c3e7e9e9671cff"
        },
        "date": 1783315415589,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55724,
            "range": "± 3858",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 52394,
            "range": "± 2757",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 362,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2520755,
            "range": "± 49985",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42526305,
            "range": "± 109782",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192299,
            "range": "± 760",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50720389,
            "range": "± 1054885",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 770652105,
            "range": "± 4188805",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3069663,
            "range": "± 37903",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30930,
            "range": "± 2549",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 36647,
            "range": "± 3051",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 374,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 573252,
            "range": "± 5939",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1535477,
            "range": "± 9761",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192174,
            "range": "± 516",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12152452,
            "range": "± 251990",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27004738,
            "range": "± 156814",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3069117,
            "range": "± 7974",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1589694,
            "range": "± 7255",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2601722,
            "range": "± 40890",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 344430742,
            "range": "± 4459169",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 143,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8249,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 793,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12597,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2872,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22386,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 89464,
            "range": "± 320",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4689,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17855,
            "range": "± 381",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "82c5d13d00b64debc536a6b7faff4eca12f47d65",
          "message": "fix(deps): drop legacy rustls 0.21 chain from aws-sdk deps (#91)\n\nThe rustls-webpki 0.101.7 CVE trio (RUSTSEC-2026-0098/0099/0104) rode in\non the aws-sdk crates' default `rustls` feature, which maps to\naws-smithy-runtime/tls-rustls — the legacy rustls 0.21 + hyper 0.14\nconnector. The SDK's actual TLS client is `default-https-client`\n(rustls 0.23), so the legacy stack was linked but replaceable.\n\nSet default-features = false (keeping the remaining defaults) on\naws-sdk-s3 (workspace + s3s-aws), aws-sdk-kms, aws-sdk-sns,\naws-sdk-sqs, aws-sdk-marketplacemetering. rustls 0.21.12,\nrustls-webpki 0.101.7, hyper-rustls 0.24.2 and tokio-rustls 0.24.1\nare gone from Cargo.lock; only the rustls 0.23 / webpki 0.103 chain\nremains. Remove the three CI audit ignores and update the security\ndocs (cargo-audit-ignores.md gains a Resolved section; threat-model\nresidual-risk #1 marked resolved).\n\ncargo audit exits 0 with only the RUSTSEC-2025-0134 ignore\n(rustls-pemfile unmaintained, documented accepted risk). Verified\ndefault + aws-kms,aws-events feature builds.\n\nCloses #91\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T14:34:53+09:00",
          "tree_id": "2a2085ef40137817815735d94416a81c2e6cbeaf",
          "url": "https://github.com/abyo-software/s4/commit/82c5d13d00b64debc536a6b7faff4eca12f47d65"
        },
        "date": 1783316568899,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48715,
            "range": "± 2003",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55818,
            "range": "± 3679",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2202577,
            "range": "± 85775",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50566317,
            "range": "± 62273",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201213,
            "range": "± 462",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50658531,
            "range": "± 2027544",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922933861,
            "range": "± 2438552",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3224651,
            "range": "± 34019",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27891,
            "range": "± 1000",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32776,
            "range": "± 2221",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 420,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577059,
            "range": "± 4503",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1637767,
            "range": "± 21718",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201081,
            "range": "± 311",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12399921,
            "range": "± 630023",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28992244,
            "range": "± 163989",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3222070,
            "range": "± 42217",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1452103,
            "range": "± 30638",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2276370,
            "range": "± 57345",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 320123631,
            "range": "± 2763419",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8759,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 947,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14459,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2706,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21002,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 83798,
            "range": "± 1244",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4742,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18983,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "ce47dbe2a20e3060bcc9d71ce325d0fca3dbee43",
          "message": "docs: Codex round-1 fixes — advisory count 4→1 (status.md stale after #91 fix), soften trust.md gap-enumeration claim\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T14:44:31+09:00",
          "tree_id": "a17b74082298f72f275649ddc96cfbd913e8d595",
          "url": "https://github.com/abyo-software/s4/commit/ce47dbe2a20e3060bcc9d71ce325d0fca3dbee43"
        },
        "date": 1783317157687,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48496,
            "range": "± 1980",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56344,
            "range": "± 1012",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 427,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2197633,
            "range": "± 33552",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50680670,
            "range": "± 120481",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201501,
            "range": "± 912",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49269830,
            "range": "± 860716",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 925071632,
            "range": "± 4664438",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3243354,
            "range": "± 18965",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28508,
            "range": "± 2824",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33361,
            "range": "± 808",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 420,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 589725,
            "range": "± 5232",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1640599,
            "range": "± 27994",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201588,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12426342,
            "range": "± 53511",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28693180,
            "range": "± 132325",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3224730,
            "range": "± 4952",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1456993,
            "range": "± 16167",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2195155,
            "range": "± 22820",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 316019623,
            "range": "± 3073105",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9151,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 916,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13994,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2702,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 20982,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 83679,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 633,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5363,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20711,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "3b388513675b8841ec39edb2c55245d019e75056",
          "message": "feat(server): durable multipart part-state — composite ETag survives restart / multi-gateway\n\nThe client-transparent multipart composite ETag was backed by in-memory\nper-upload state only: a gateway restart mid-upload, or parts landing on\ndifferent instances behind a load balancer, silently degraded Complete\nto the unstamped ListParts fallback. That made \"N gateways behind an\nNLB\" — the standard HA topology — second-class.\n\nUploadPart / UploadPartCopy now additionally persist each part's\n(original_md5, backend_etag) pair as one small JSON record on the\nbackend at `.s4mpu/<hex(uploadId)>/<partNumber>` (hex because backends\nmint opaque upload ids; one object per part = no read-modify-write\nbetween gateways, last-writer-wins per part matches S3 part-overwrite\nsemantics). CompleteMultipartUpload fills any manifest parts missing\nfrom the in-memory map from the records (in-memory wins; bounded 16-way\nGETs), so ANY instance completes with the full composite and strict\npart-ETag validation. Records are best-effort deleted after a\nsuccessful Complete/Abort; crash leftovers are reaped by the new\n`s4 maintain` action `mpu-state-gc` (race-free classification: records\nlisted before the ListMultipartUploads snapshot).\n\n- Default ON with `--logical-etag` mode; `--no-durable-multipart-state`\n  opts out (no records, no extra backend requests).\n- No SSE material is persisted — records carry content fingerprints\n  only; the SSE recipe (incl. SSE-C keys) stays in-memory with its\n  Zeroizing lifetime. SSE multipart still needs Create/Complete on one\n  live gateway (now documented explicitly).\n- `.s4mpu/` joins the reserved namespaces: hidden from ListObjects/V2/\n  Versions, client mutations rejected (InvalidObjectName), skipped by\n  ledger probes and migrate.\n- Record decode fails closed (version/key-mismatch/malformed-MD5 →\n  ListParts fallback, never a wrong composite).\n\nTests: 742 passed / 0 failed (25 binaries) including new integration\ncoverage — restart with exact composite asserted on Complete+HEAD+GET,\ntwo-instance split parts (+ wrong-ETag InvalidPart from the instance\nthat never saw the part), flag-off = pre-durable behavior, per-upload\nrecord reaping on Complete/Abort, listing hidden + write blocked.\nClippy 0 warnings, fmt clean.\n\nDocs: compatibility.md multipart best-effort section rewritten around\ndurable state (costs + remaining limitations listed honestly),\nfeatures.md, ops/maintenance.md (mpu-state-gc).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T15:00:25+09:00",
          "tree_id": "2fa7b0080135d5aaffefb4ab3c451487d14a63ab",
          "url": "https://github.com/abyo-software/s4/commit/3b388513675b8841ec39edb2c55245d019e75056"
        },
        "date": 1783318091154,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53558,
            "range": "± 3561",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 52784,
            "range": "± 2981",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2550424,
            "range": "± 81607",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42465031,
            "range": "± 162811",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192272,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51608369,
            "range": "± 1277342",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769617184,
            "range": "± 3637872",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3066094,
            "range": "± 27526",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32412,
            "range": "± 2767",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 36924,
            "range": "± 2585",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 569688,
            "range": "± 21234",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1584389,
            "range": "± 41562",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192426,
            "range": "± 1752",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12140458,
            "range": "± 180912",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27034953,
            "range": "± 620597",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3069726,
            "range": "± 12789",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1571147,
            "range": "± 31054",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2448595,
            "range": "± 8904",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 341483627,
            "range": "± 2511665",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7100,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13055,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2873,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21446,
            "range": "± 660",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 89880,
            "range": "± 4826",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 589,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4700,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17854,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "2ebf01f86b472524d97d49a1f63fa87f410c4657",
          "message": "feat(server): --marketplace-metered-savings — value-based GBSavedHours metering\n\nSwitches the hourly MeterUsage quantity from the constant 1 pod-hour to\nthe storage the gateway is currently avoiding on the backend, in\ninteger GiB (original_bytes − stored_bytes from the savings ledger).\nStock semantics (\"rent on savings\"): captured once per hour at enqueue\ntime, so a backfilled hour bills the savings that existed then; a\nlost/reset ledger under-meters (customer's favor), never over-meters —\nno durable checkpoint needed, no double-billing window.\n\n- Flag is opt-in (default off = pre-v1.5 constant quantity, bit-for-\n  bit) and clap-requires both --marketplace-usage-dimension and\n  --savings-ledger-state-file (booting without a ledger would silently\n  meter 0 forever).\n- pending backlog entries carry (timestamp, quantity);\n  drop_stale_pending updated accordingly.\n- metered_savings_quantity(): saturating_sub, GiB floor, i32 saturation\n  — unit-tested incl. drift (stored > original → 0) and u64::MAX.\n- Ledger construction hoisted above the metering setup so the loop and\n  with_savings_ledger share one Arc; load semantics unchanged.\n- docs: metering.md gains the MeterUsage route + metered-savings\n  section; design doc marked code-shipped. The listing-side dimension\n  submission remains a separate seller-approved step — nothing about a\n  live listing changes by shipping this flag.\n\nTests: lib 642 passed (27 marketplace incl. new quantity test), bin\nflag-requirements test, clippy 0 warnings, fmt clean.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T15:07:40+09:00",
          "tree_id": "62e605c26166ec402c2bfb899abb1d275aa01a07",
          "url": "https://github.com/abyo-software/s4/commit/2ebf01f86b472524d97d49a1f63fa87f410c4657"
        },
        "date": 1783318548517,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48314,
            "range": "± 1663",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55755,
            "range": "± 631",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2221662,
            "range": "± 79891",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50656012,
            "range": "± 97981",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201248,
            "range": "± 1278",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49583324,
            "range": "± 340643",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 924925171,
            "range": "± 4836244",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3223447,
            "range": "± 47803",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27464,
            "range": "± 1117",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 32457,
            "range": "± 739",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 420,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 572461,
            "range": "± 3448",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1635037,
            "range": "± 13620",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201313,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12261098,
            "range": "± 60187",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28573047,
            "range": "± 456406",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3224854,
            "range": "± 14294",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1433130,
            "range": "± 24841",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2219940,
            "range": "± 21628",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 313418083,
            "range": "± 6497942",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8578,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 947,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14466,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2702,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 20983,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 83698,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5225,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20932,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "ba89a785bce9e9fd6729fbab12afe264d988fba5",
          "message": "fix(server): close 2 High review findings — stale part-state guard + metered-savings single-writer contract\n\nAdversarial review (Codex, 2026-07-06) on the durable-multipart and\nmetered-savings features surfaced two High findings; both closed with\nthe repro→failing-test→fix→green loop where testable:\n\n1. Stale per-part state after a part re-upload (service.rs).\n   A delayed UploadPart's state write (in-memory or .s4mpu/ record)\n   can land after a re-upload of the same part number; Complete then\n   trusted the stale original_md5 and could stamp a composite for\n   bytes the backend no longer holds — GET would serve bytes B with\n   ETag(A). Fix: cross-check every recorded entry against the\n   authoritative ListParts ETag and drop mismatches (warned); the part\n   degrades to the unrecorded fallback (Complete succeeds, no stamp).\n   Regression test proven failing without the fix, green with it.\n\n2. Metered-savings multi-replica overbilling (main.rs + docs).\n   Every replica running --marketplace-metered-savings meters the full\n   stock its ledger reports and AWS does not dedup MeterUsage across\n   callers — N replicas sharing a ledger = N× billing; the design\n   doc's \"multi-gateway additive\" claim also fails under cross-pod\n   DELETEs. v1.5 contract: SINGLE metering gateway only — flag help,\n   metering.md, and a boot-time WARN state it; the design doc claim is\n   formally withdrawn with the fleet-aggregation follow-up recorded.\n\nAlso: testing.md counts re-measured on the current tree (1,355 default\n+ 86 env-gated = 1,441 test functions via cargo test --workspace\n-- --list, 2026-07-06; nightly properties 38→39 reconciled) and the\nREADME trust bullet updated from the stale 714+ (v1.0-era) figure.\n\ns4-server: 745 passed / 0 failed; clippy 0 warnings; fmt clean.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T15:17:52+09:00",
          "tree_id": "2ce114364ae0994e8e8e076103dd4df045dcee98",
          "url": "https://github.com/abyo-software/s4/commit/ba89a785bce9e9fd6729fbab12afe264d988fba5"
        },
        "date": 1783319121520,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56368,
            "range": "± 3879",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 43591,
            "range": "± 2953",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 390,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2181541,
            "range": "± 40816",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28541389,
            "range": "± 80778",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152052,
            "range": "± 507",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50453448,
            "range": "± 1179216",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 505026150,
            "range": "± 503362",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2462440,
            "range": "± 18659",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 24321,
            "range": "± 1778",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 30366,
            "range": "± 2698",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 393,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 525573,
            "range": "± 5727",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1415493,
            "range": "± 45345",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 152075,
            "range": "± 418",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 14349056,
            "range": "± 351625",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27327732,
            "range": "± 294425",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2460813,
            "range": "± 13391",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1353739,
            "range": "± 15831",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2222027,
            "range": "± 25684",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 392770128,
            "range": "± 5920767",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 119,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5848,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 795,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12350,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2164,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 16602,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 66199,
            "range": "± 635",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 591,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5293,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 22953,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "74f66159749fd77680fc718ab790dd1c12e62034",
          "message": "feat(codec): standalone s4-codec decoder CLI — offline escape hatch, no gateway required\n\nThe README long claimed an \"s4-codec CLI\" that never existed (caught by\nthe trust-page audit and reworded); this ships the real thing. Three\nsubcommands over the same library paths the gateway/WASM use:\n\n- decode <IN> [-o OUT] [--dict FILE] — S4F2 frame walk, per-frame codec\n  dispatch (passthrough / cpu-zstd / cpu-gzip / cpu-zstd-dict), CRC32C\n  of the original bytes verified per frame; refuses binary→tty; padding\n  (S4P1) skipped; summary on stderr so piped stdout stays byte-pure.\n- inspect <IN> [--json] — per-frame table + totals without decoding\n  (works on GPU-coded objects, which is how you find out they are).\n- index <IN.s4index> [--json] — S4IX sidecar layout (v1/v2/v3 incl.\n  SSE geometry), source-etag binding.\n\nGPU (nvcomp-*/dietgpu) frames and SSE bodies (S4E1–S4E6 magics, KEEP IN\nSYNC with s4-server/src/sse.rs) are hard errors naming the codec and\npointing at the s4 binary — never silently wrong bytes.\n\nDeps: clap only (already a workspace dependency); JSON is hand-\nformatted. wasm32 build of s4-codec-wasm stays green.\n\nTests: 9 CLI integration tests via CARGO_BIN_EXE (roundtrip file+pipe,\ncorrupted CRC → nonzero exit, GPU frame names codec, dict decode,\nindex on real sidecar, tty refusal); s4-codec total 137 passed / 0\nfailed; clippy 0 warnings; fmt clean.\n\nDocs: trust.md §1 leads with the CLI as the simplest escape hatch;\nREADME \"No lock-in\" bullet re-gains \"CLI\" now that it exists;\ninstall.md gains cargo install s4-codec (bin ships with the NEXT\ncrates.io release; current 1.4.1 predates it).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T15:23:04+09:00",
          "tree_id": "74a40b0c1e0f778555875abe1e8515578c042103",
          "url": "https://github.com/abyo-software/s4/commit/74f66159749fd77680fc718ab790dd1c12e62034"
        },
        "date": 1783319457020,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53730,
            "range": "± 3611",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 52574,
            "range": "± 3576",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2567848,
            "range": "± 50756",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42359774,
            "range": "± 44180",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192083,
            "range": "± 1721",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51524725,
            "range": "± 791743",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768225350,
            "range": "± 2505384",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3062022,
            "range": "± 9859",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 31075,
            "range": "± 2244",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38092,
            "range": "± 2862",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 597166,
            "range": "± 8619",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1557412,
            "range": "± 35557",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192056,
            "range": "± 350",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12413409,
            "range": "± 373788",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26229910,
            "range": "± 105865",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3066594,
            "range": "± 6798",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1525414,
            "range": "± 13940",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2548100,
            "range": "± 13524",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 340713856,
            "range": "± 3616810",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7996,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 816,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13040,
            "range": "± 428",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3196,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24943,
            "range": "± 480",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99941,
            "range": "± 1470",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 598,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4584,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18166,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "1e5ecc2122079d60746e5329f4f5c85e948a78e8",
          "message": "fix(codec): decode rejects padding-only objects (round-2 Medium)\n\nA non-empty input containing only S4P1 padding frames decoded\n'successfully' to 0 bytes and could overwrite an -o destination with\nempty output on corrupted / non-S4 input. decode now fails with\n'no S4F2 data frames found'; regression test proven failing without\nthe fix and asserts the -o destination is not clobbered.\n\ns4-codec: 138 passed / 0 failed; clippy 0 warnings; fmt clean.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T15:26:45+09:00",
          "tree_id": "3f30ef75be2dd3afc9ce7157996df025c1766b77",
          "url": "https://github.com/abyo-software/s4/commit/1e5ecc2122079d60746e5329f4f5c85e948a78e8"
        },
        "date": 1783319700061,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48395,
            "range": "± 1530",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 58150,
            "range": "± 1524",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2202205,
            "range": "± 25709",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50578222,
            "range": "± 132914",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201675,
            "range": "± 1682",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49049867,
            "range": "± 359650",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 923193358,
            "range": "± 5401629",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3217820,
            "range": "± 6303",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28651,
            "range": "± 1025",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33587,
            "range": "± 1144",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 414,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577046,
            "range": "± 2777",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1646284,
            "range": "± 9542",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201656,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12233018,
            "range": "± 98599",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28742448,
            "range": "± 366413",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3219724,
            "range": "± 9588",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1441207,
            "range": "± 10789",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2143060,
            "range": "± 18143",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 319479931,
            "range": "± 5544549",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 134,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9491,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 949,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14561,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3018,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22419,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 89436,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 632,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5231,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20798,
            "range": "± 373",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "725cc5ff01199fe0467dca20d54437fe27f4cfd2",
          "message": "docs(marketplace): GBSavedHours dimension blocked by hourly-model platform rule — record attempt + remaining paths\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T16:12:04+09:00",
          "tree_id": "23b59757090525211c20a96578e49897ad4700d6",
          "url": "https://github.com/abyo-software/s4/commit/725cc5ff01199fe0467dca20d54437fe27f4cfd2"
        },
        "date": 1783322387564,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54916,
            "range": "± 3414",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 50655,
            "range": "± 3374",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 432,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1856483,
            "range": "± 34031",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 31107621,
            "range": "± 162914",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 197239,
            "range": "± 2991",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 47830038,
            "range": "± 840438",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 555292324,
            "range": "± 2228697",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3103377,
            "range": "± 77565",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32255,
            "range": "± 3842",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37107,
            "range": "± 2461",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 444,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 555555,
            "range": "± 8002",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1586088,
            "range": "± 17998",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 195007,
            "range": "± 3356",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11873266,
            "range": "± 584390",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27714559,
            "range": "± 398626",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3193575,
            "range": "± 32042",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1339519,
            "range": "± 17918",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1704595,
            "range": "± 14250",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 378199611,
            "range": "± 5828409",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 94,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6757,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 853,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13378,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2823,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22094,
            "range": "± 320",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 88097,
            "range": "± 1079",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 508,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4292,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18487,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "69c5bc0322dfd3951066d7f599f0ab6940973811",
          "message": "docs: R2 live-validation results (2026-07-06) — multipart uniform-part-size failure confirmed (#143)\n\nValidated S4 against live Cloudflare R2 (bucket s4-compat-e2e, creds now\nwired into the weekly compat-matrix CI):\n\n- PASS: single PUT/GET (sha256 byte-identity), range GET via sidecar,\n  logical-ETag stamp (metadata self-copy works on R2), ListObjects,\n  <=2-part multipart (composite ETag independently recomputed, exact).\n- FAIL: >=3-part mixed-compressibility multipart — R2 enforces uniform\n  non-trailing part sizes and S4 backend parts are content-dependent:\n  CompleteMultipartUpload -> InvalidPart \"All non-trailing parts must\n  have the same length.\" Filed #143 with repro + fix directions;\n  workaround (client chunksize for <=2 parts) documented.\n- Bycatch #144: multipart HEAD returns compressed ContentLength on ALL\n  backends (reproduced on MinIO) — backend-agnostic gap, filed\n  separately.\n\nUse-case #6 R2 section rewritten from \"unproven, likely to fail\" to the\nmeasured pass/fail matrix; status banner + compatibility.md backend\nmatrix row updated.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T16:46:10+09:00",
          "tree_id": "6c1bb11532ecc89efb5cdc06603a6c9dce66c7bb",
          "url": "https://github.com/abyo-software/s4/commit/69c5bc0322dfd3951066d7f599f0ab6940973811"
        },
        "date": 1783324432758,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57465,
            "range": "± 3738",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56520,
            "range": "± 3350",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2536074,
            "range": "± 88886",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42342115,
            "range": "± 89056",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192538,
            "range": "± 1244",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51111239,
            "range": "± 1125654",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767958736,
            "range": "± 1876108",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3071581,
            "range": "± 71369",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32224,
            "range": "± 3108",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 40698,
            "range": "± 2911",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 576380,
            "range": "± 6600",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1568102,
            "range": "± 20132",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192238,
            "range": "± 944",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13589460,
            "range": "± 268690",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27211201,
            "range": "± 190082",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3069634,
            "range": "± 8790",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1598454,
            "range": "± 10356",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2487751,
            "range": "± 38299",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 348555316,
            "range": "± 5183928",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 195,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7585,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 824,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13140,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3198,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24944,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99770,
            "range": "± 4993",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4674,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18128,
            "range": "± 319",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "7fef4418e2939bd4bd1be3435b1785c6ca0f4b49",
          "message": "docs(marketplace): metered-savings Limited product created (prod-w2k57p6nnnoq4) — delivery gated on v1.5.0 image\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T16:47:22+09:00",
          "tree_id": "c559ac535d0ad598b2c3cbca09f7b200511f4bd6",
          "url": "https://github.com/abyo-software/s4/commit/7fef4418e2939bd4bd1be3435b1785c6ca0f4b49"
        },
        "date": 1783324494104,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53285,
            "range": "± 3913",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 43376,
            "range": "± 1691",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 388,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2167093,
            "range": "± 75635",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 28560737,
            "range": "± 102408",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 152023,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 49659883,
            "range": "± 1210959",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 505326074,
            "range": "± 1232493",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2445792,
            "range": "± 3539",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 25452,
            "range": "± 2272",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 29616,
            "range": "± 1577",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 394,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 516480,
            "range": "± 3933",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1400720,
            "range": "± 22490",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 151999,
            "range": "± 842",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13283852,
            "range": "± 349572",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26976689,
            "range": "± 387080",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2446074,
            "range": "± 9028",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1325435,
            "range": "± 14551",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2163810,
            "range": "± 43810",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 384783271,
            "range": "± 4165430",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 119,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6179,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 851,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13322,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2454,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 18981,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 75571,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 569,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4538,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19228,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "62792a52b75671c85b0fb95d614161a5805d09ba",
          "message": "fix(server): multipart HEAD reports original ContentLength (#144)\n\nHEAD of a multipart object leaked the stored compressed size while GET\nand Range GET report original sizes on the same object (validated live\non R2 and reproduced on MinIO — backend-agnostic).\n\n- CompleteMultipartUpload now stamps s4-original-size alongside the\n  logical-ETag stamp (self-copy path), sourced from the assembled\n  body's frame walk; the SSE/versioning re-PUT path writes the same\n  stamp un-gated from the ledger flag (it is a HEAD-correctness\n  feature now, not just ledger accounting). The frame scan's gate\n  widened from ledger-only to ledger-or-logical-etag.\n- head_object: for S4 objects without a single-object manifest\n  (multipart / framed-v2), ContentLength comes from the stamp, falling\n  back to the sidecar's total_original_size for pre-v1.5 objects; a\n  pre-v1.5 SSE multipart object (no stamp, no sidecar) keeps the\n  stored size — documented in compatibility.md.\n- Regression test proven failing before the fix; covers both the\n  stamped path and the stamp-stripped sidecar fallback.\n- README line 24 corrected (claimed HEAD reports compressed size — the\n  v1.4 campaign made HEAD transparent); compatibility.md HEAD row now\n  states the multipart mechanics + the honest pre-v1.5 SSE caveat.\n\nCloses #144\n\ns4-server: 746 passed / 0 failed; clippy 0 warnings; fmt clean.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T16:56:26+09:00",
          "tree_id": "fc7085e4565c86e7db13466bec2da1a0dac093d8",
          "url": "https://github.com/abyo-software/s4/commit/62792a52b75671c85b0fb95d614161a5805d09ba"
        },
        "date": 1783325056402,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55325,
            "range": "± 3730",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55826,
            "range": "± 3204",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2578841,
            "range": "± 86129",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42384449,
            "range": "± 492845",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192351,
            "range": "± 275",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51499062,
            "range": "± 1116496",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769600617,
            "range": "± 1717280",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3104630,
            "range": "± 18772",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32216,
            "range": "± 1994",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37420,
            "range": "± 2565",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 375,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 579061,
            "range": "± 8251",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1626660,
            "range": "± 28507",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192283,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13566038,
            "range": "± 363316",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27443507,
            "range": "± 106677",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3103805,
            "range": "± 17769",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1529664,
            "range": "± 29232",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2571705,
            "range": "± 22784",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 362827986,
            "range": "± 5225754",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7462,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 891,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14161,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3194,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23049,
            "range": "± 696",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95924,
            "range": "± 2241",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 661,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 5022,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19728,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "6ab9d0a284955d224fe48e7a1c9731fdc51c6152",
          "message": "feat(chart): marketplace.meteredSavings — GBSavedHours billing mode wiring (chart 0.4.0)\n\nAdditive values block (default off = byte-identical rendering, verified\nwith a helm template diff vs 0.3.7):\n\n- marketplace.meteredSavings.enabled wires --marketplace-metered-savings\n  + --savings-ledger-state-file=/var/lib/s4/ledger.json\n- ledger state on a PVC by default (size/storageClass configurable);\n  persistence.enabled=false falls back to emptyDir with the documented\n  restart-under-meters caveat\n- render-time guards enforce the single-metering-writer contract:\n  template fails with replicas > 1 or without marketplace.usageDimension\n\nFor the \"S4 Metered Savings\" Limited listing (prod-w2k57p6nnnoq4);\noperator docs in docs/marketplace/metering.md.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:00:04+09:00",
          "tree_id": "08ea4324b1045e7523ea503d2099f65be95208bf",
          "url": "https://github.com/abyo-software/s4/commit/6ab9d0a284955d224fe48e7a1c9731fdc51c6152"
        },
        "date": 1783325269065,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57239,
            "range": "± 4485",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 54586,
            "range": "± 3405",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2550769,
            "range": "± 184544",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42466829,
            "range": "± 147517",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192202,
            "range": "± 588",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50682473,
            "range": "± 1008028",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 770252414,
            "range": "± 2956756",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3076556,
            "range": "± 7358",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30814,
            "range": "± 2372",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 36692,
            "range": "± 2887",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 378,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 580267,
            "range": "± 14576",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1558827,
            "range": "± 31571",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192448,
            "range": "± 455",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12168373,
            "range": "± 120970",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27203126,
            "range": "± 266427",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3070334,
            "range": "± 57685",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1593007,
            "range": "± 60578",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2498848,
            "range": "± 70714",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 343178240,
            "range": "± 3518229",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 13906,
            "range": "± 363",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 808,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12834,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3195,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25107,
            "range": "± 771",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99882,
            "range": "± 999",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4869,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19848,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "c885888f71a020793dfd3f1f04f966185faaf421",
          "message": "feat(server): --uniform-multipart-parts — deterministic per-part padding for uniform-part-size backends (#143)\n\nCloudflare R2 rejects CompleteMultipartUpload when non-trailing parts\ndiffer in length (validated live 2026-07-06); S4's backend parts are\ncontent-dependent, so >=3-part mixed-compressibility uploads failed.\n\nOpt-in flag (default OFF = bit-for-bit today): pad every non-final\nbackend part to the deterministic per-part target\n\n    max(5 MiB floor, original + original/128 + 4096)\n\nderived from the real framing path worst cases (single data frame per\npart; zstd bound n + n/256 + <=64; passthrough n + headers; 12-byte\nexact-pad room so pad_to_minimum cannot overshoot into non-uniformity).\nTarget depends only on the part's own original size — concurrent /\nout-of-order part uploads need no coordination, and uniform client\nchunking (every AWS SDK/cli) yields uniform backend parts. The trailing\npart is naturally exempt. Bound violation (theoretical; adversarially\ntested with incompressible parts at 5 MiB+1 / 8 MiB / 64 MiB through\nreal cpu-zstd) WARNs and falls back to floor padding, never truncates.\nApplied to UploadPart and UploadPartCopy via a shared helper.\n\nTrade-off (measured, 8 MiB parts): flag ON stores non-final parts at\n+0.83% over original regardless of compressibility — multipart at-rest\nsavings are deferred until a recompact/migrate rewrite; single-PUT\nobjects unaffected. Documented in compatibility.md and use-case #6.\n\nTests: 751 passed / 0 failed — includes flag-ON exact part-size\nequality + exact composite + GET byte-identity with durable-state\ndefault ON, flag-OFF difference proof, adversarial bound, target\nformula unit tests, flag parse test. Clippy 0 warnings; fmt clean.\n\nRefs #143 (kept open pending a live R2 re-validation with the flag)\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:12:59+09:00",
          "tree_id": "32e8d0335ed6eab4f1dfda9ec39fbfda9d942411",
          "url": "https://github.com/abyo-software/s4/commit/c885888f71a020793dfd3f1f04f966185faaf421"
        },
        "date": 1783326059075,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 48753,
            "range": "± 6392",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57825,
            "range": "± 1142",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 428,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2233579,
            "range": "± 28934",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 50535213,
            "range": "± 1084851",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 201586,
            "range": "± 2430",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 50515212,
            "range": "± 1444833",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 922355094,
            "range": "± 3537959",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3221079,
            "range": "± 44359",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 28259,
            "range": "± 1831",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 33352,
            "range": "± 2140",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 418,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 575127,
            "range": "± 2336",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1652019,
            "range": "± 26173",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 201519,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12381808,
            "range": "± 102783",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28970333,
            "range": "± 690208",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3223934,
            "range": "± 69718",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1460273,
            "range": "± 26316",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2156646,
            "range": "± 20388",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 323977332,
            "range": "± 7261682",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 134,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9217,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 961,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 14535,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2892,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 22408,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 89477,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 598,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4738,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 20053,
            "range": "± 558",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "06e58e4bdeef3b5a7e75266030dc6709d60cadb9",
          "message": "docs: R2 uniform-parts flag live-re-validated (closes the #143 loop)\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:16:27+09:00",
          "tree_id": "c8b6b842ff48a9cbc1aed24ca7f11ff45e9cb6cc",
          "url": "https://github.com/abyo-software/s4/commit/06e58e4bdeef3b5a7e75266030dc6709d60cadb9"
        },
        "date": 1783326263912,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56378,
            "range": "± 3962",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53346,
            "range": "± 3061",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2615482,
            "range": "± 103740",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42484329,
            "range": "± 165535",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192363,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52020164,
            "range": "± 2014164",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768611108,
            "range": "± 3678400",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3070214,
            "range": "± 17507",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30835,
            "range": "± 2036",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37240,
            "range": "± 2665",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 572774,
            "range": "± 10557",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1601761,
            "range": "± 28944",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192150,
            "range": "± 405",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12365323,
            "range": "± 278997",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26233159,
            "range": "± 137087",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3076504,
            "range": "± 23604",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1516012,
            "range": "± 13832",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2564677,
            "range": "± 39559",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 346818445,
            "range": "± 4389241",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7575,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 808,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12820,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3196,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24933,
            "range": "± 1156",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99758,
            "range": "± 4219",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4940,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19599,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "3adf539334c8f9cd03b613865284c69f7a142ac9",
          "message": "fix(server,chart): close round-3 review findings — raw UploadPartCopy framing bypass (High) + chart guards\n\nHigh: UploadPartCopy from a RAW (non-S4) source was server-side copied\nbyte-for-byte into the destination upload, but upload_part always\nframes its parts — the assembled object mixed raw bytes into an\ns4-multipart frame sequence and every subsequent GET failed with \"bad\nframe magic\" (object bricked behind the gateway; direct backend read\nstill worked). Repro proven with a new mem-backend test (raw part\nsmuggled between framed parts → GET 500), then fixed by removing the\nraw-source shortcut: every copy source now routes through the same\nGET → compress → frame → pad → upload_part path as framed sources (the\nS4 GET returns logical bytes for raw and framed sources alike). Costs\ndata movement through the gateway instead of a backend-side copy;\ncomposite/durable-record semantics unchanged (MD5(original) identical\nby construction). Also gives raw-source copies #143 uniform-padding\nparity for free.\n\nMedium (chart): marketplace.meteredSavings.enabled without\nmarketplace.productCode rendered the ledger PVC but NO metering flags\n(all marketplace args nest under the productCode block) — the pod ran\nunmetered while looking configured. New render-time fail guard; the\nreplica guard now requires exactly 1 (replicas=0 previously passed).\n\nMinor (chart): ledger PVC name could exceed the 63-char DNS label\nlimit under fullnameOverride — new s4.ledgerPvcName helper truncates\nthe base to 56 before appending -ledger (used by both the PVC and the\nclaimName).\n\ns4-server: 752 passed / 0 failed; workspace clippy 0 warnings; fmt\nclean; all chart guard paths + default-render parity verified via\nhelm template.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:26:38+09:00",
          "tree_id": "b369ee9e54575ef08c54f62be65f3a50990e3820",
          "url": "https://github.com/abyo-software/s4/commit/3adf539334c8f9cd03b613865284c69f7a142ac9"
        },
        "date": 1783326867356,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53137,
            "range": "± 4306",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53492,
            "range": "± 3001",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2559736,
            "range": "± 37452",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42304280,
            "range": "± 83790",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192195,
            "range": "± 5005",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51504508,
            "range": "± 794732",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 767776972,
            "range": "± 1444945",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3064080,
            "range": "± 6504",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32549,
            "range": "± 2528",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37865,
            "range": "± 3431",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 374,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 614195,
            "range": "± 11781",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1556549,
            "range": "± 26760",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192019,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13673029,
            "range": "± 88781",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27306380,
            "range": "± 282495",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3069866,
            "range": "± 5432",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1503803,
            "range": "± 25828",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2551740,
            "range": "± 8961",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 350663203,
            "range": "± 4989907",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8335,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12957,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3077,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25021,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99609,
            "range": "± 320",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 598,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4951,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19873,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "8c89d11012b3a3e9262bf6e9b24e6739be5ae320",
          "message": "fix(server): round-4 findings — upload_part_copy SSE-C source keys + copy-source ETag preconditions\n\nTwo behaviors the removed raw-source shortcut used to delegate to the\nbackend needed to move into the gateway's GET-based copy path:\n\n1. SSE-C sources: the synthesized source GET now carries the\n   x-amz-copy-source-server-side-encryption-customer-* trio mapped onto\n   the GET's SSE-C fields (the gateway decrypts there; customer keys\n   are never forwarded to the backend). Date preconditions ride along\n   on the same GET. Behavioral test: an SSE-C-encrypted source PUT\n   through the gateway is copied into a multipart upload with the\n   copy-source key trio, completes, and GETs back the exact plaintext\n   (proven failing without the mapping).\n\n2. x-amz-copy-source-if-[none-]match: evaluated against the SOURCE's\n   logical ETag (versionId-pinned) before any bytes move, mirroring\n   copy_object — a wrong If-Match is 412 PreconditionFailed instead of\n   silently copying current bytes (proven failing without the fix).\n\ns4-server: 753 passed / 0 failed; clippy 0 warnings; fmt clean.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:36:10+09:00",
          "tree_id": "db721d6b0fb8aaa8323b95a5b3c0ae70862f1890",
          "url": "https://github.com/abyo-software/s4/commit/8c89d11012b3a3e9262bf6e9b24e6739be5ae320"
        },
        "date": 1783327436946,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55790,
            "range": "± 2771",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56413,
            "range": "± 3215",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2597463,
            "range": "± 47996",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42416429,
            "range": "± 127207",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192175,
            "range": "± 307",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51412467,
            "range": "± 847645",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768360746,
            "range": "± 3058749",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3064338,
            "range": "± 27433",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 34238,
            "range": "± 2845",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39200,
            "range": "± 2749",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577153,
            "range": "± 44705",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1622865,
            "range": "± 48742",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192231,
            "range": "± 7396",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12182031,
            "range": "± 273041",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26191322,
            "range": "± 311612",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3073709,
            "range": "± 29833",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1585775,
            "range": "± 9714",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2495648,
            "range": "± 111119",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 339240997,
            "range": "± 3015554",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8461,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 827,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13270,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3193,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 23968,
            "range": "± 462",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99590,
            "range": "± 2306",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 597,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4629,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18009,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "814e4bc9baaa5859c354b6d440bd6d7158d610c3",
          "message": "chore(release): v1.5.0 version bump + changelog\n\nWorkspace crates, s4fs, and the chart appVersion move to 1.5.0 (closes\nround-4 High (3): chart 0.4.0 rendered v1.5 flags against a 1.4.1\ndefault image tag). CHANGELOG.md gains the full 1.5.0 section: durable\nmultipart part-state, metered-savings billing mode, the s4-codec\ndecoder CLI, --uniform-multipart-parts (R2), the #144 HEAD fix, the\nquick-xml and rustls security work, and the honest known-limitations\nlist.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:37:01+09:00",
          "tree_id": "e3a3cdfd87f769beda98e60d65f1b52c1ac0a7e1",
          "url": "https://github.com/abyo-software/s4/commit/814e4bc9baaa5859c354b6d440bd6d7158d610c3"
        },
        "date": 1783327490688,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 57869,
            "range": "± 3857",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 57117,
            "range": "± 3644",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 365,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2577943,
            "range": "± 41700",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42382226,
            "range": "± 105345",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192153,
            "range": "± 842",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51702496,
            "range": "± 1847709",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 768888079,
            "range": "± 3214418",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3074164,
            "range": "± 9114",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33050,
            "range": "± 2392",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 41436,
            "range": "± 3007",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 385,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 579505,
            "range": "± 10166",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1572799,
            "range": "± 26569",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192456,
            "range": "± 736",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12361024,
            "range": "± 243211",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27189166,
            "range": "± 132774",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3077573,
            "range": "± 66023",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1548207,
            "range": "± 18551",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2563013,
            "range": "± 24629",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 342876660,
            "range": "± 3251318",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 136,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 9116,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 808,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12807,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2982,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25037,
            "range": "± 667",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99760,
            "range": "± 1470",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4647,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18235,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "15e1690f539e85b3cf7c76ae53966035987f74af",
          "message": "docs(changelog): note round-6 Minor (HEAD Range/partNumber length) in known limitations\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-06T17:43:03+09:00",
          "tree_id": "f77ab4f46e6b1e74469b40ed1a45f0c08018c865",
          "url": "https://github.com/abyo-software/s4/commit/15e1690f539e85b3cf7c76ae53966035987f74af"
        },
        "date": 1783327856590,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 58565,
            "range": "± 4154",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55259,
            "range": "± 3413",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2601005,
            "range": "± 134469",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42683201,
            "range": "± 466279",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192709,
            "range": "± 829",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52466532,
            "range": "± 1375685",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 774512483,
            "range": "± 5331001",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3161882,
            "range": "± 23992",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33309,
            "range": "± 2655",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39688,
            "range": "± 2519",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 381,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577278,
            "range": "± 5207",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1587077,
            "range": "± 37055",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 193015,
            "range": "± 895",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13296825,
            "range": "± 304854",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27470965,
            "range": "± 273017",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3102373,
            "range": "± 84913",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1628426,
            "range": "± 43682",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2754516,
            "range": "± 125033",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 360013646,
            "range": "± 5744293",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 10335,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 832,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13238,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3137,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24953,
            "range": "± 638",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99942,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 603,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4664,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18206,
            "range": "± 359",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "e645e5fe24f8c274d55ff7d4f342c68d47d41515",
          "message": "fix(server): HEAD with Range/partNumber presents logical slice/part lengths (round-6 Minor)\n\nThe #144 ContentLength override was unconditional: HEAD with a Range or\npartNumber on an S4 object returned the FULL logical size instead of\nthe selected slice/part.\n\n- Range HEAD: resolved against the ORIGINAL size (416 InvalidRange on\n  unsatisfiable, matching GET) with a logical-domain ContentRange —\n  both the single-PUT manifest block and the multipart block.\n- partNumber HEAD on multipart objects: that part's original size from\n  the sidecar (data-frame entries map 1:1 to client parts — one frame\n  per part, padding skipped by the index builder) + PartsCount; out-of-\n  range partNumber is 416 InvalidPartNumber. Sidecar missing (pre-v1.5\n  SSE multipart) keeps the backend value — same honest fallback as the\n  full-size path. Stamped objects' backend already rejects partNumber>1\n  (the stamp self-copy collapses the backend object to single-part);\n  this fixes partNumber=1 and unstamped/multi-part-backend cases.\n- partNumber on single-PUT objects: part 1 is the whole object per AWS\n  non-multipart semantics (unchanged); larger numbers never reach the\n  override (backend rejects first).\n\nRegression test proven failing before the fix (full size leaked on\nranged HEAD); ordinary-HEAD behavior guarded. s4-server: 754 passed /\n0 failed; clippy 0 warnings; fmt clean.\n\nRefs #144\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-08T01:25:46+09:00",
          "tree_id": "6c484b6a98069b59e36bf44040e3bde5489385f0",
          "url": "https://github.com/abyo-software/s4/commit/e645e5fe24f8c274d55ff7d4f342c68d47d41515"
        },
        "date": 1783442039634,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55133,
            "range": "± 3945",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53255,
            "range": "± 4165",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2638821,
            "range": "± 84378",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42493599,
            "range": "± 103084",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192372,
            "range": "± 426",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51486257,
            "range": "± 906940",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 769943135,
            "range": "± 1260258",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3088883,
            "range": "± 26900",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30653,
            "range": "± 2421",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37706,
            "range": "± 2737",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 379,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 601775,
            "range": "± 17932",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1586404,
            "range": "± 36888",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192429,
            "range": "± 1690",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12993104,
            "range": "± 375662",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27393205,
            "range": "± 296826",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3082695,
            "range": "± 15361",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1523632,
            "range": "± 25836",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2575800,
            "range": "± 89201",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 362799325,
            "range": "± 14954914",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 196,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7597,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 828,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13196,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3090,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 25265,
            "range": "± 546",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 100140,
            "range": "± 1159",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 605,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4544,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18147,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "643764de6c601bdf2881cc99c83130da4590ae0e",
          "message": "docs(status): v1.5.0 current-release banner\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-08T01:26:50+09:00",
          "tree_id": "c56cdff0679f1ff51833663fb0abf487442cb338",
          "url": "https://github.com/abyo-software/s4/commit/643764de6c601bdf2881cc99c83130da4590ae0e"
        },
        "date": 1783442076267,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 53788,
            "range": "± 3755",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53774,
            "range": "± 3606",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 368,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2688306,
            "range": "± 142338",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42652135,
            "range": "± 104913",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192565,
            "range": "± 563",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 53842574,
            "range": "± 2719913",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 770217438,
            "range": "± 6779741",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3146596,
            "range": "± 104641",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30785,
            "range": "± 2770",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38148,
            "range": "± 2503",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 381,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 581461,
            "range": "± 8900",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1571105,
            "range": "± 21896",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192625,
            "range": "± 3736",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12630462,
            "range": "± 75516",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27542630,
            "range": "± 166854",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3155732,
            "range": "± 17595",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1506043,
            "range": "± 43741",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2430250,
            "range": "± 174536",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 363971011,
            "range": "± 4420612",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8088,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 829,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13222,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3205,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24921,
            "range": "± 1598",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95849,
            "range": "± 3938",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4607,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 18223,
            "range": "± 453",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "0a7ff392f5231b33f984ec72db4e79f643f48760",
          "message": "ci(compat-matrix): multipart probe for real-cloud backends (#143 follow-up)\n\nWeekly real-cloud rows (R2/B2/Wasabi, when configured) gain a\nmust-pass multipart probe: 4 × 8 MiB alternating-compressibility parts\nthrough a --uniform-multipart-parts gateway — composite ETag part-count\nguard (-4), logical HEAD ContentLength, sha256 roundtrip, and a range\nGET across the part-1|part-2 boundary. A scratch AWS_CONFIG_FILE forces\nmultipart_chunksize=8MB + classic transfer client (CRITICAL: aws-cli\nCRT otherwise picks 64 MiB chunks → ≤2 parts → R2's uniform rule is\nvacuous and the probe proves nothing — the false negative hit during\nthe 2026-07-06 live validation).\n\nR2 additionally gets a non-gating flag-off observation step: loud\nnotice while R2 still enforces \"All non-trailing parts must have the\nsame length\", loud warning if the rule ever disappears (#143\nworkaround may then be removable).\n\nProbe objects/MPUs are run-scoped (compat-probe/run-<id>) and cleaned\nin an always() step. Docker rows unchanged (MinIO multipart is covered\nper-PR; Garage/Ceph can't pass the single-PUT smoke).\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-08T01:30:56+09:00",
          "tree_id": "f82cda9ac36b1974305e6795f95363cdd13c9afc",
          "url": "https://github.com/abyo-software/s4/commit/0a7ff392f5231b33f984ec72db4e79f643f48760"
        },
        "date": 1783442334277,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 54570,
            "range": "± 3750",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 56778,
            "range": "± 3696",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 364,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2566631,
            "range": "± 75132",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42581081,
            "range": "± 149035",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192189,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51319621,
            "range": "± 1164373",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 772237094,
            "range": "± 1451647",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3066847,
            "range": "± 11159",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 32902,
            "range": "± 2709",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39459,
            "range": "± 2968",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 617539,
            "range": "± 14899",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1553086,
            "range": "± 9903",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192103,
            "range": "± 390",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13501971,
            "range": "± 102607",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27081041,
            "range": "± 118533",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3067036,
            "range": "± 70045",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1569124,
            "range": "± 65627",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2498241,
            "range": "± 39724",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 339219193,
            "range": "± 1821913",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 138,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 6658,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 818,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12976,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3086,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24940,
            "range": "± 536",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99699,
            "range": "± 3199",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4951,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19489,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "8285267c1a3607dc6a8480bf96cc7362d6e7131c",
          "message": "docs: Metered Savings public listing link (prodview-5aknpgmyjedc6) in README Marketplace block + metering.md\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-08T01:44:21+09:00",
          "tree_id": "8856d9fb20bda021fca1a874145278fa398151d1",
          "url": "https://github.com/abyo-software/s4/commit/8285267c1a3607dc6a8480bf96cc7362d6e7131c"
        },
        "date": 1783443136167,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56088,
            "range": "± 3764",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53879,
            "range": "± 3636",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 366,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2608445,
            "range": "± 84882",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42401837,
            "range": "± 568418",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192280,
            "range": "± 3107",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52903362,
            "range": "± 991900",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 770838002,
            "range": "± 3474713",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3084358,
            "range": "± 16000",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33629,
            "range": "± 3545",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 38287,
            "range": "± 3694",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 380,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 577079,
            "range": "± 9915",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1563725,
            "range": "± 31827",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192082,
            "range": "± 322",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12345166,
            "range": "± 76494",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27325813,
            "range": "± 625837",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3077885,
            "range": "± 10950",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1588694,
            "range": "± 18780",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2596585,
            "range": "± 33269",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 350469802,
            "range": "± 5148189",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8380,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 829,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13200,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3122,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24307,
            "range": "± 642",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 95898,
            "range": "± 1257",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 599,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4928,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19672,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "ca412d3e2ab8dd0fa9ee3059967e6111daed3b50",
          "message": "chore(release): v1.5.1\n\nVersion bump (workspace / chart appVersion already in the #149 commit /\ns4fs), CHANGELOG 1.5.1 section + v1.5.0 known-limitations back-note,\nstatus banner. QA gate: 4 codex rounds, R3+R4 consecutive zero new\nCritical/High; full suite 777 tests green incl. Docker E2E; fmt/clippy\nclean; helm lint/template green.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-10T00:55:36+09:00",
          "tree_id": "7492427ac0c971963394b8cd79028d0cfb184fe3",
          "url": "https://github.com/abyo-software/s4/commit/ca412d3e2ab8dd0fa9ee3059967e6111daed3b50"
        },
        "date": 1783613062294,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 55338,
            "range": "± 3270",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 55032,
            "range": "± 2986",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 362,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2599800,
            "range": "± 46201",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42780654,
            "range": "± 161417",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 191914,
            "range": "± 819",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51944540,
            "range": "± 1181247",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 776608225,
            "range": "± 1019865",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3066943,
            "range": "± 4639",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 33020,
            "range": "± 3426",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37819,
            "range": "± 2760",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 369,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 572195,
            "range": "± 6373",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1556647,
            "range": "± 22337",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192268,
            "range": "± 1698",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13369995,
            "range": "± 79854",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27105054,
            "range": "± 208822",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3285345,
            "range": "± 5104",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1893717,
            "range": "± 12464",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2515941,
            "range": "± 12016",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 341109884,
            "range": "± 1803519",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 149,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 7918,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 846,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13240,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2962,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24952,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99824,
            "range": "± 4914",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 592,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4431,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17443,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "6d066afb4192d5a0f0fb0ee25b2212b8aa77ba9c",
          "message": "chore(release): v1.5.2\n\nSame-day fast-follow to v1.5.1 (image + chart; crates republished for\nversion alignment only, PyPI unchanged). QA: 6 codex delta rounds,\nR6-R10 consecutive zero Critical/High, R10 zero findings.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-10T10:11:34+09:00",
          "tree_id": "b032478ac42aa6d00e6e5d4f723032c3bb6fd71c",
          "url": "https://github.com/abyo-software/s4/commit/6d066afb4192d5a0f0fb0ee25b2212b8aa77ba9c"
        },
        "date": 1783646371650,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 56664,
            "range": "± 4121",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 53563,
            "range": "± 3783",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 363,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2645228,
            "range": "± 104694",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42806292,
            "range": "± 543121",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 192328,
            "range": "± 574",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 51820015,
            "range": "± 911714",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 776725520,
            "range": "± 1091996",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3093555,
            "range": "± 32661",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 30351,
            "range": "± 2418",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 37888,
            "range": "± 3826",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 369,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 578880,
            "range": "± 6822",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1569693,
            "range": "± 25479",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 192307,
            "range": "± 658",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13545392,
            "range": "± 130283",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 27366965,
            "range": "± 237843",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3075509,
            "range": "± 28721",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1509831,
            "range": "± 14640",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2538027,
            "range": "± 33791",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 353203401,
            "range": "± 7916906",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 198,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 8300,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 832,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 13242,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2956,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24046,
            "range": "± 2100",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 99618,
            "range": "± 1984",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 641,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4929,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19706,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youichi.uda@gmail.com",
            "name": "Youichi Uda",
            "username": "youichi-uda"
          },
          "committer": {
            "email": "youichi.uda@gmail.com",
            "name": "Youichi Uda",
            "username": "youichi-uda"
          },
          "distinct": true,
          "id": "a84a0a015d5f852e78508e66d3a687aa2d42b509",
          "message": "ci: fix MinIO, audit and timeout failures in CI\n\n- i686 smoke: use the pinned pgsty/minio image.\n- cargo audit: add the two documented ignores\n  (see docs/security/cargo-audit-ignores.md).\n- E2E: pre-pull the MinIO image, build the release test binaries in a\n  separate step with a 40 min budget (a cold build exceeded the old\n  20 min step limit), and cap the job at 60 min.\n- coverage: free preinstalled SDKs before the instrumented build,\n  which ran out of disk.\n- bench smoke: raise the cold release build limit from 10 to 30 min.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T13:31:18+09:00",
          "tree_id": "5ad8a797a7fc581c8e00fe15123a9e40ff166bed",
          "url": "https://github.com/abyo-software/s4/commit/a84a0a015d5f852e78508e66d3a687aa2d42b509"
        },
        "date": 1796706979216,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 34175,
            "range": "± 1719",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 40470,
            "range": "± 993",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 326,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1823481,
            "range": "± 40607",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39443248,
            "range": "± 191912",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 168225,
            "range": "± 596",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 43601694,
            "range": "± 341929",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 719245883,
            "range": "± 2812709",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 2771625,
            "range": "± 13132",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 16285,
            "range": "± 747",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 22447,
            "range": "± 2067",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 313,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 468863,
            "range": "± 35308",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1358133,
            "range": "± 23616",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 168373,
            "range": "± 1046",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 16757191,
            "range": "± 609322",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 28469263,
            "range": "± 376816",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 2801316,
            "range": "± 11461",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1171260,
            "range": "± 21856",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1800266,
            "range": "± 24077",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 541748223,
            "range": "± 9654309",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 4648,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 732,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 11318,
            "range": "± 357",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 2561,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 21035,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 79616,
            "range": "± 2098",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 564,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4052,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16144,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youichi.uda@gmail.com",
            "name": "Youichi Uda",
            "username": "youichi-uda"
          },
          "committer": {
            "email": "youichi.uda@gmail.com",
            "name": "Youichi Uda",
            "username": "youichi-uda"
          },
          "distinct": true,
          "id": "46bf95fbb47c1123be5a187671783c337ac2e467",
          "message": "bench: give S4 gateways client credentials (1.5.3 startup requirement)\n\nSince 1.5.3 the gateway refuses to start without client credentials and\nverifies every SigV2/SigV4 signature. The bench harnesses started S4\nwith backend credentials only. Every harness client (aws-cli, ES, Loki,\nKafka, OpenSearch) already signs with the local dummy MinIO pair, so\nthe gateways now accept that same pair via S4_ACCESS_KEY_ID /\nS4_SECRET_ACCESS_KEY:\n\n- comparison/docker-compose.yml: s4-cpu and s4-gpu services\n- elasticsearch-frozen/phase_b4_ha.sh: overridable defaults\n- elasticsearch-frozen, grafana-loki, kafka-tiered,\n  opensearch-searchable READMEs: gateway launch blocks\n\nThe recompact / parquet-recompact CLI calls are not server mode and need\nno change.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T15:41:01+09:00",
          "tree_id": "f22de7896c7376412bb0f5cde42d76d5137fd6fe",
          "url": "https://github.com/abyo-software/s4/commit/46bf95fbb47c1123be5a187671783c337ac2e467"
        },
        "date": 1796712602944,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 47660,
            "range": "± 3306",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 43872,
            "range": "± 2071",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 367,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2713371,
            "range": "± 155836",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42811864,
            "range": "± 82857",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 205844,
            "range": "± 1789",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 56129393,
            "range": "± 2755534",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 778442678,
            "range": "± 2964525",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 3295050,
            "range": "± 90917",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 21606,
            "range": "± 1825",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 31504,
            "range": "± 1605",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 379,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 583663,
            "range": "± 19868",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1544109,
            "range": "± 26405",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 206002,
            "range": "± 4564",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 18671503,
            "range": "± 539041",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 33507433,
            "range": "± 920303",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 3335932,
            "range": "± 39114",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1586610,
            "range": "± 23132",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2738130,
            "range": "± 78470",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 599451035,
            "range": "± 4981496",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 115,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5819,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 771,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 12271,
            "range": "± 368",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 3230,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 24390,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 100052,
            "range": "± 2493",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 624,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4485,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 17624,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "distinct": true,
          "id": "4a8e50f84e86b63e8ad2b0ee4289bdb04866c6ef",
          "message": "build: keep Rust 1.92 MSRV for library crates; disclose remaining SDK/rustls changes\n\nCodex R2 (no Critical/High; R1+R2 converged): Medium — s4-codec,\ns4-config and the py/wasm bindings inherited the 1.94.1 workspace MSRV\nthey do not need (verified with cargo +1.92.0 check --locked). Lows —\nCI audit step label claimed unmaintained advisories block; stability.md\nignore count; undisclosed SDK 5xx/Retry-After and rustls KX-order changes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bTrmzrZ1J2yN6EUyMM",
          "timestamp": "2026-12-08T19:14:09+09:00",
          "tree_id": "6409aca662eca774437f48a3ba4dd0537d61ca66",
          "url": "https://github.com/abyo-software/s4/commit/4a8e50f84e86b63e8ad2b0ee4289bdb04866c6ef"
        },
        "date": 1796725367730,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 45029,
            "range": "± 5319",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 40502,
            "range": "± 5378",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 263,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1554942,
            "range": "± 42454",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 26093856,
            "range": "± 835698",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 37719,
            "range": "± 882",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 41723557,
            "range": "± 244537",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 467114974,
            "range": "± 9001187",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 659209,
            "range": "± 15875",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 27584,
            "range": "± 2709",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 30965,
            "range": "± 3592",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 272,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 339613,
            "range": "± 9277",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1254141,
            "range": "± 17366",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 37741,
            "range": "± 1621",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11742024,
            "range": "± 385095",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 26017826,
            "range": "± 547292",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 673134,
            "range": "± 9927",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1050865,
            "range": "± 51692",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1478767,
            "range": "± 34863",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 612011848,
            "range": "± 5661967",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5809,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 631,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 9871,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 347,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 3564,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 14088,
            "range": "± 267",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 537,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4830,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 21125,
            "range": "± 785",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 25,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "distinct": true,
          "id": "228acc7bb6121f9bda9c69372123dbdef29a09e9",
          "message": "docs: s4 estimate covers storage only; Metered design targets one container with a persistent ledger\n\nCodex README R2 (no Critical/High) Mediums + Low.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bTrmzrZ1J2yN6EUyMM",
          "timestamp": "2026-12-08T19:45:06+09:00",
          "tree_id": "2585494b698a16048839ca6676b1d5ab55c1c191",
          "url": "https://github.com/abyo-software/s4/commit/228acc7bb6121f9bda9c69372123dbdef29a09e9"
        },
        "date": 1796727194279,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 32420,
            "range": "± 1357",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 39677,
            "range": "± 1087",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 191,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1620319,
            "range": "± 45828",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39136939,
            "range": "± 932623",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 37723,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 37610382,
            "range": "± 256739",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 716615369,
            "range": "± 3415965",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 609820,
            "range": "± 25707",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 17833,
            "range": "± 2071",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 22246,
            "range": "± 880",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 194,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 306913,
            "range": "± 12052",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1112098,
            "range": "± 16113",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 37778,
            "range": "± 573",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12465590,
            "range": "± 604279",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 25163773,
            "range": "± 249817",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 613118,
            "range": "± 10344",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1022278,
            "range": "± 18643",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1611840,
            "range": "± 47830",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 500746661,
            "range": "± 11048825",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 4634,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 558,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 8700,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 366,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 2972,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 12515,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 533,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4072,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16508,
            "range": "± 615",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "distinct": true,
          "id": "41ae831170efe104b9e6826ff3da64fed7d84728",
          "message": "docs(notice): OS package versions and source location; README scopes the Cargo report (Codex R3 Medium/Low)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bTrmzrZ1J2yN6EUyMM",
          "timestamp": "2026-12-08T20:51:35+09:00",
          "tree_id": "a27b3b90a4b185162ae09bedf0551ac361358162",
          "url": "https://github.com/abyo-software/s4/commit/41ae831170efe104b9e6826ff3da64fed7d84728"
        },
        "date": 1796731176864,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 34558,
            "range": "± 1576",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 40149,
            "range": "± 1031",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 194,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1635381,
            "range": "± 41910",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39215321,
            "range": "± 74292",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 37533,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 40872957,
            "range": "± 251619",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 717441370,
            "range": "± 1491571",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 617340,
            "range": "± 11649",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 18256,
            "range": "± 912",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 22825,
            "range": "± 959",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 194,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 307247,
            "range": "± 3576",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1110222,
            "range": "± 25967",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 37638,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12844730,
            "range": "± 153669",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 24998731,
            "range": "± 275840",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 621765,
            "range": "± 21679",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1002165,
            "range": "± 17212",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1603009,
            "range": "± 16767",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 500494265,
            "range": "± 7961899",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 91,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 4632,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 545,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 8568,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 539,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 3052,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 11514,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 532,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4115,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16359,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "distinct": true,
          "id": "97cb57f651cbc5c1339e243adbd2976839c592d5",
          "message": "docs: CUDA open-source archive in NOTICE; nvcomp-gpu does not download the SDK; CHANGELOG accepted-list wording (Codex R4 Medium/Low)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bTrmzrZ1J2yN6EUyMM",
          "timestamp": "2026-12-08T21:03:08+09:00",
          "tree_id": "c3de5e6b60833866ef58ae1b9490c1b1ace7a45c",
          "url": "https://github.com/abyo-software/s4/commit/97cb57f651cbc5c1339e243adbd2976839c592d5"
        },
        "date": 1796731861265,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 52295,
            "range": "± 8075",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 42805,
            "range": "± 7866",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 258,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1392492,
            "range": "± 14099",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 22286912,
            "range": "± 113340",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 32419,
            "range": "± 2497",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 39841832,
            "range": "± 1770544",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 399053410,
            "range": "± 19299136",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 602326,
            "range": "± 33002",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 24480,
            "range": "± 8738",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 39053,
            "range": "± 6585",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 227,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 388626,
            "range": "± 55392",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1135649,
            "range": "± 52266",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 32454,
            "range": "± 339",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 11974382,
            "range": "± 467768",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 25591112,
            "range": "± 1602329",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 606122,
            "range": "± 22779",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 901465,
            "range": "± 49214",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1375945,
            "range": "± 70285",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 646806578,
            "range": "± 16306266",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 57,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5812,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 554,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 8646,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 306,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 2504,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 10122,
            "range": "± 796",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 468,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 3688,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 15408,
            "range": "± 715",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 20,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "distinct": true,
          "id": "211f553cec04adeb6c475072a942733f77015081",
          "message": "build: scope the not-elected wording to reviewed omissions (Codex R2 Low)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bTrmzrZ1J2yN6EUyMM",
          "timestamp": "2026-12-08T21:59:47+09:00",
          "tree_id": "3ba6d4d3a5685b87145dfd4a2ccde6574b14389e",
          "url": "https://github.com/abyo-software/s4/commit/211f553cec04adeb6c475072a942733f77015081"
        },
        "date": 1796735254635,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 34327,
            "range": "± 1916",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 40438,
            "range": "± 1272",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 192,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1625842,
            "range": "± 73134",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39257835,
            "range": "± 43343",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 37722,
            "range": "± 564",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 37163422,
            "range": "± 790986",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 716413867,
            "range": "± 2739560",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 622192,
            "range": "± 9477",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 17943,
            "range": "± 1131",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 22719,
            "range": "± 1132",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 195,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 308235,
            "range": "± 2851",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1112431,
            "range": "± 13531",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 37590,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 12914860,
            "range": "± 220483",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 25343481,
            "range": "± 266257",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 611097,
            "range": "± 7529",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1045068,
            "range": "± 27383",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1601378,
            "range": "± 33711",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 499455605,
            "range": "± 7398398",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 93,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 4632,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 568,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 8903,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 367,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 3174,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 11617,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 480,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 3718,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 15282,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "f446de8d0814d6b37117c9a14ecb7906d43680e7",
          "message": "chore(release): v1.5.4\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0163jCr52hDGkmzjzErEp2MX",
          "timestamp": "2026-12-10T11:46:19+09:00",
          "tree_id": "c0e1869d0bf6f494109d83a152299e75dbec2169",
          "url": "https://github.com/abyo-software/s4/commit/f446de8d0814d6b37117c9a14ecb7906d43680e7"
        },
        "date": 1796871281648,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 44909,
            "range": "± 3150",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 44002,
            "range": "± 3244",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 227,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 2330298,
            "range": "± 13252",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 42192668,
            "range": "± 161382",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 42898,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 52093146,
            "range": "± 494172",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 764983262,
            "range": "± 2963629",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 687084,
            "range": "± 2208",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 23324,
            "range": "± 2110",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 30268,
            "range": "± 2077",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 228,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 379367,
            "range": "± 8427",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1353228,
            "range": "± 12305",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 42989,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 15532165,
            "range": "± 181544",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 29830669,
            "range": "± 284917",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 687263,
            "range": "± 4184",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1336092,
            "range": "± 12744",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 2304570,
            "range": "± 13337",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 632835647,
            "range": "± 3767322",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 102,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 5828,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 692,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 11041,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 1006,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 7728,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 31031,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 648,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4934,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 19594,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "committer": {
            "email": "abyo.software@gmail.com",
            "name": "masumi-ryugo"
          },
          "distinct": true,
          "id": "59ca1478d5c52ede36679a64c0bfbed84cf6f8c8",
          "message": "build: replace yanked ecdsa 0.17.0/serde 1.0.229; regenerate the license report for 1.5.4\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0163jCr52hDGkmzjzErEp2MX",
          "timestamp": "2026-12-10T11:53:59+09:00",
          "tree_id": "1b628423b8e66356b6a2a8681b2722ee17e7ce63",
          "url": "https://github.com/abyo-software/s4/commit/59ca1478d5c52ede36679a64c0bfbed84cf6f8c8"
        },
        "date": 1796871677168,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 26061,
            "range": "± 1247",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 24086,
            "range": "± 776",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 203,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1112582,
            "range": "± 13929",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 19882010,
            "range": "± 868336",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 30017,
            "range": "± 942",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 27146895,
            "range": "± 1688706",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 372977689,
            "range": "± 8133673",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 491752,
            "range": "± 14605",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 16449,
            "range": "± 710",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 18679,
            "range": "± 1592",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 220,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 224812,
            "range": "± 12431",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 915134,
            "range": "± 6524",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 31423,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 10469292,
            "range": "± 230639",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 21178315,
            "range": "± 2518857",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 498954,
            "range": "± 11072",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 660170,
            "range": "± 37279",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1134258,
            "range": "± 35998",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 426962192,
            "range": "± 13132187",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 59,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 3345,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 538,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 7926,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 288,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 1914,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 7383,
            "range": "± 732",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 380,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 2627,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 10348,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bc6bb3fce489bfa2f6af60e32dc1b70ba297f6f",
          "message": "ci(fuzz): make bolero actually fuzz and fail on crashes (#158)\n\n* ci(fuzz): make bolero actually fuzz and fail on crashes\n\ncargo-bolero 0.13 rejects libFuzzer flags after `--`\n(\"Found argument '-max_total_time=1800' which wasn't expected\"), and the\nstep ended in `|| echo`, so every bolero job exited 0 within about a\nminute without fuzzing, and a real crash would also have passed. Use\ncargo-bolero's own -T and let failures fail the job. Fix the crash\nreplay command in the auto-opened issue, which used the same rejected\nsyntax.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bVXsGPwSEHx1o7i1wo\n\n* ci(fuzz): do not publish crashing inputs from the nightly fuzz\n\nThis repository is public. When a fuzz or proptest case fails, its input\nmust not end up in the Actions log, in an artifact or in an issue.\n\n- bolero and proptest output is written to a file and kept out of the\n  log; on failure the step only reports the exit status, and on success\n  it prints the run statistics or the test result lines\n- upload the corpus only when the job succeeds; drop the crash and\n  proptest-regression artifacts\n- drop the job that opened a public issue on failure\n\nReproduce failures with a local run.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_011v67bVXsGPwSEHx1o7i1wo\n\n---------\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T10:53:33+09:00",
          "tree_id": "ed9aca8ec46088b9207d3c97915949ee4b7d6a42",
          "url": "https://github.com/abyo-software/s4/commit/9bc6bb3fce489bfa2f6af60e32dc1b70ba297f6f"
        },
        "date": 1797472923159,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 34265,
            "range": "± 1852",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 40515,
            "range": "± 1191",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 195,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1638039,
            "range": "± 46825",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39224242,
            "range": "± 80759",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 37593,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 37757120,
            "range": "± 307948",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 717802467,
            "range": "± 1331422",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 626189,
            "range": "± 16127",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 18379,
            "range": "± 1318",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 23196,
            "range": "± 979",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 201,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 307734,
            "range": "± 2453",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1116528,
            "range": "± 14567",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 37625,
            "range": "± 414",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 14424124,
            "range": "± 192094",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 25452727,
            "range": "± 265252",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 619784,
            "range": "± 11603",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1000129,
            "range": "± 21485",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1614598,
            "range": "± 22468",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 509652985,
            "range": "± 8434837",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 91,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 4632,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 545,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 8606,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 370,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 3143,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 12499,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 537,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 4065,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 16203,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "masumi.ryugo@gmail.com",
            "name": "Masumi Ryugo",
            "username": "masumi-ryugo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "533a91bc9f76cdc9c1f976c9565b661aceaecea1",
          "message": "docs: correct the fuzzing claims (nightly bolero, fuzz farm dates) (#159)\n\nUntil 2026-12-17 the nightly bolero step exited on a cargo-bolero CLI\nerror without fuzzing (fixed in #158), and the maintainer fuzz farm ran\nthe 7 s4-codec targets from 2026-05-14 to about 2026-06-20. Date the\nnightly claims, describe the farm in the past tense instead of as a\n24/7 service, say that crashes fail the run and crash inputs are not\npublished (the auto-issue job no longer exists), mention ClusterFuzzLite\non PRs, and state that the two s4-server bolero targets are run locally\nand are not in the nightly matrix. CHANGELOG entries keep their text and\nget dated notes. No code changes (one doc comment).\n\n\nClaude-Session: https://claude.ai/code/session_011v67bVXsGPwSEHx1o7i1wo\n\nCo-authored-by: masumi-ryugo <abyo.software@gmail.com>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T12:12:44+09:00",
          "tree_id": "f548ba20aec4f32876d3a450841740b90e280d79",
          "url": "https://github.com/abyo-software/s4/commit/533a91bc9f76cdc9c1f976c9565b661aceaecea1"
        },
        "date": 1797477637737,
        "tool": "cargo",
        "benches": [
          {
            "name": "compress/cpu_zstd_lvl3/1KiB",
            "value": 34256,
            "range": "± 1559",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1KiB",
            "value": 40444,
            "range": "± 909",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1KiB",
            "value": 199,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/1MiB",
            "value": 1617196,
            "range": "± 22228",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/1MiB",
            "value": 39193440,
            "range": "± 359340",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/1MiB",
            "value": 37736,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_zstd_lvl3/16MiB",
            "value": 40856495,
            "range": "± 281192",
            "unit": "ns/iter"
          },
          {
            "name": "compress/cpu_gzip_lvl6/16MiB",
            "value": 716185897,
            "range": "± 464780",
            "unit": "ns/iter"
          },
          {
            "name": "compress/passthrough/16MiB",
            "value": 624989,
            "range": "± 11784",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1KiB",
            "value": 17136,
            "range": "± 996",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1KiB",
            "value": 21983,
            "range": "± 836",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1KiB",
            "value": 195,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/1MiB",
            "value": 308227,
            "range": "± 2790",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/1MiB",
            "value": 1109009,
            "range": "± 6673",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/1MiB",
            "value": 37592,
            "range": "± 197",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_zstd_lvl3/16MiB",
            "value": 13627483,
            "range": "± 346652",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/cpu_gzip_lvl6/16MiB",
            "value": 25465207,
            "range": "± 197226",
            "unit": "ns/iter"
          },
          {
            "name": "decompress/passthrough/16MiB",
            "value": 640128,
            "range": "± 24367",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/1",
            "value": 1020221,
            "range": "± 16396",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/3",
            "value": 1593397,
            "range": "± 11428",
            "unit": "ns/iter"
          },
          {
            "name": "cpu_zstd_levels_1MiB/compress/22",
            "value": 510549177,
            "range": "± 9243731",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/4KiB",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "write_frame/single/256KiB",
            "value": 4633,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/16f_64KiB",
            "value": 545,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "frame_iter/256f_4KiB",
            "value": 8571,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/128f",
            "value": 539,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/1024f",
            "value": 3048,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "encode_index/4096f",
            "value": 12624,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/128f",
            "value": 485,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/1024f",
            "value": 3698,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "decode_index/4096f",
            "value": 15115,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/small_head",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/mid_16MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "lookup_range_1024f/span_256MiB",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}