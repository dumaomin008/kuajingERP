#!/usr/bin/env python3
"""Migrate *List.vue to erp-workset layout (align with OrderMasterList)."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VIEWS = ROOT / "src" / "views"

SKIP_LIST = {
    ROOT / "src/views/data-center/order/OrderMasterList.vue",
    ROOT / "src/views/data-center/product/ProductMasterList.vue",
    ROOT / "src/views/first-mile/plans/FirstMilePlanList.vue",
    ROOT / "src/views/ModulePlaceholder.vue",
}

ALERT_RE = re.compile(
    r"<el-alert\s[^>]*class=\"(?:dc-tip|orders-tip|svc-tip|sys-tip|bf-tip)\"[^>]*/>\s*",
    re.DOTALL,
)

PAGE_OPEN = re.compile(
    r"<div class=\"(dc-page|orders-page|svc-page|sys-page|bf-page)\">"
)

CARD_OPEN = re.compile(
    r"<el-card\s+shadow=\"never\"\s+class=\"(dc-card|orders-card|svc-card|sys-card|bf-card)\">"
)

HEADER = """    <header class="erp-workset__head">
      <div>
        <h1 class="erp-workset__title">{{ (route.meta.title as string) || '列表' }}</h1>
        <p v-if="route.meta.description" class="erp-workset__sub">{{ route.meta.description }}</p>
      </div>
    </header>
"""

CARD_CLOSE = "</el-card>"


def ensure_use_route(script: str) -> str:
    if "useRoute()" in script:
        return script
    if "useRouter()" in script:
        if "useRoute, useRouter" not in script:
            script = script.replace(
                "import { useRouter } from 'vue-router'",
                "import { useRoute, useRouter } from 'vue-router'",
            )
        script = script.replace(
            "const router = useRouter()",
            "const route = useRoute()\nconst router = useRouter()",
            1,
        )
        return script
    script = re.sub(
        r"<script setup lang=\"ts\">\s*",
        '<script setup lang="ts">\nimport { useRoute } from \'vue-router\'\n\nconst route = useRoute()\n',
        script,
        count=1,
    )
    return script


def strip_list_scoped_styles(text: str) -> str:
    for pat in (
        r"\.dc-page\s*\{[^}]*\}\s*",
        r"\.dc-tip\s*\{[^}]*\}\s*",
        r"\.dc-card\s*\{[^}]*\}\s*",
        r"\.orders-page\s*\{[^}]*\}\s*",
        r"\.orders-tip\s*\{[^}]*\}\s*",
        r"\.orders-card\s*\{[^}]*\}\s*",
        r"\.svc-page\s*\{[^}]*\}\s*",
        r"\.svc-tip\s*\{[^}]*\}\s*",
        r"\.svc-card\s*\{[^}]*\}\s*",
        r"\.sys-page\s*\{[^}]*\}\s*",
        r"\.sys-tip\s*\{[^}]*\}\s*",
        r"\.sys-card\s*\{[^}]*\}\s*",
        r"\.bf-page\s*\{[^}]*\}\s*",
        r"\.bf-tip\s*\{[^}]*\}\s*",
        r"\.bf-card\s*\{[^}]*\}\s*",
        r"\.dc-table\s*\{[^}]*\}\s*",
        r"\.orders-table\s*\{[^}]*\}\s*",
        r"\.svc-table\s*\{[^}]*\}\s*",
        r"\.sys-table\s*\{[^}]*\}\s*",
        r"\.bf-table\s*\{[^}]*\}\s*",
        r"\.toolbar\s*\{[^}]*\}\s*",
    ):
        text = re.sub(pat, "", text)
    return text


def migrate_list(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    if path.resolve() in {p.resolve() for p in SKIP_LIST}:
        return False
    if "erp-workset" in text and not re.search(
        r"class=\"(dc-page|orders-page|svc-page|sys-page|bf-page)\"", text
    ):
        return False
    if not PAGE_OPEN.search(text):
        return False

    original = text
    m = re.search(r"<script setup[^>]*>", text)
    if not m:
        return False
    start, end = m.end(), text.find("</script>", m.end())
    script = text[start:end]
    text = text[:start] + ensure_use_route(script) + text[end:]

    text = ALERT_RE.sub("", text)
    text = PAGE_OPEN.sub('<div class="erp-workset">', text, count=1)
    text = text.replace(
        '<div class="erp-workset">',
        '<div class="erp-workset">\n' + HEADER,
        1,
    )
    text = CARD_OPEN.sub('<div class="erp-panel">', text, count=1)

    panel_i = text.find('<div class="erp-panel">')
    if panel_i != -1:
        ci = text.find(CARD_CLOSE, panel_i)
        if ci != -1:
            text = text[:ci] + "</div>" + text[ci + len(CARD_CLOSE) :]

    text = text.replace('class="toolbar"', 'class="erp-filter-row"')
    text = text.replace("class='toolbar'", "class='erp-filter-row'")
    for cls in ("dc-table", "orders-table", "svc-table", "sys-table", "bf-table"):
        text = text.replace(f'class="{cls}"', 'class="erp-table"')

    text = strip_list_scoped_styles(text)

    if text == original:
        return False
    path.write_text(text, encoding="utf-8")
    return True


def migrate_detail(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    if re.search(r'<div class="erp-detail">', text) and not re.search(
        r'<div class="(dc-detail|orders-detail|bf-detail)">', text
    ):
        if "erp-detail-hero" not in text and "<el-page-header" in text:
            text2 = re.sub(
                r'(<div class="erp-detail">\s*\n\s*)(<el-page-header)',
                r'\1<div class="erp-detail-hero">\n        \2',
                text,
                count=1,
            )
            text2 = re.sub(
                r"(</el-page-header>)(\s*\n)(?=\s*<(?:el-empty|template))",
                r"\1\n      </div>\2",
                text2,
                count=1,
            )
            if text2 != text:
                path.write_text(text2, encoding="utf-8")
                return True
        return False

    original = text
    if not re.search(r'<div class="(dc-detail|orders-detail|bf-detail)">', text):
        return False

    text = re.sub(
        r'<div class="(dc-detail|orders-detail|bf-detail)">',
        '<div class="erp-detail">',
        text,
        count=1,
    )

    if "erp-detail-hero" not in text:
        text = re.sub(
            r'(<div class="erp-detail">\s*\n\s*)(<el-page-header)',
            r'\1<div class="erp-detail-hero">\n        \2',
            text,
            count=1,
        )
        text = re.sub(
            r"(</el-page-header>)(\s*\n)(?=\s*<(?:el-empty|template))",
            r"\1\n      </div>\2",
            text,
            count=1,
        )

    text = text.replace('class="dc-card"', 'class="erp-panel"')
    text = text.replace('class="orders-card"', 'class="erp-panel"')
    text = text.replace('class="dc-desc"', 'class="erp-panel"')
    text = text.replace('class="orders-desc"', 'class="erp-panel"')

    for pat in (
        r"\.dc-detail\s*\{[^}]*\}\s*",
        r"\.orders-detail\s*\{[^}]*\}\s*",
        r"\.bf-detail\s*\{[^}]*\}\s*",
    ):
        text = re.sub(pat, "", text)

    if text != original:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def main() -> None:
    n1 = n2 = 0
    for path in sorted(VIEWS.rglob("*List.vue")):
        if migrate_list(path):
            print("list", path.relative_to(ROOT))
            n1 += 1
    for path in sorted(VIEWS.rglob("*Detail.vue")):
        if migrate_detail(path):
            print("detail", path.relative_to(ROOT))
            n2 += 1
    print("counts", n1, n2)


if __name__ == "__main__":
    main()
