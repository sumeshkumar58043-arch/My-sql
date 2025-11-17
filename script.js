document.addEventListener('DOMContentLoaded', () => {
    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');
    const topicSearch = document.getElementById('topicSearch');
    const navList = document.getElementById('navList');
    const detailsNodes = Array.from(document.querySelectorAll('details.topic'));

    // Open any topics marked to open by default
    detailsNodes.forEach(d => {
        if (d.classList.contains('open-by-default')) {
            d.open = true;
        }
    });

    // Expand/Collapse all
    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', () => {
            detailsNodes.forEach(d => d.open = true);
        });
    }
    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', () => {
            detailsNodes.forEach(d => d.open = false);
        });
    }

    // Smooth scroll for sidebar anchors
    navList.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const id = link.getAttribute('href').substring(1);
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                if (el.tagName.toLowerCase() === 'details') {
                    el.open = true;
                }
            }
        });
    });

    // Topic search filters sidebar items by text
    if (topicSearch) {
        topicSearch.addEventListener('input', () => {
            const q = topicSearch.value.toLowerCase().trim();
            navList.querySelectorAll('li').forEach(li => {
                const text = li.textContent.toLowerCase();
                li.style.display = text.includes(q) ? '' : 'none';
            });
        });
    }

    // Copy-to-clipboard for code blocks
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const code = btn.closest('.code-block')?.querySelector('pre code');
            if (!code) return;
            const text = code.innerText.replace(/\n+$/, '\n');
            try {
                await navigator.clipboard.writeText(text);
                const original = btn.textContent;
                btn.textContent = 'Copied!';
                btn.disabled = true;
                setTimeout(() => {
                    btn.textContent = original;
                    btn.disabled = false;
                }, 1200);
            } catch (err) {
                console.error('Copy failed', err);
            }
        });
    });
});

