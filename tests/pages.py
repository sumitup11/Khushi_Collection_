"""Check the branch under GitHub Pages' subpath, without contacting the live store or WhatsApp."""
import shutil
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
site = 'https://sumitup11.github.io/Khushi_Collection_/'


def check(browser, width):
    context = browser.new_context(viewport={'width': width, 'height': 850},
                                  is_mobile=width < 700, has_touch=width < 700,
                                  reduced_motion='reduce')
    errors = []

    def static(route):
        url = route.request.url.split('?')[0]
        file = (root / (url[len(site):] or 'index.html')).resolve()
        if url.startswith(site) and root in file.parents and file.is_file() and file.suffix in (
            '.html', '.css', '.js', '.jpg'
        ):
            return route.fulfill(path=file)
        errors.append(url)
        return route.abort()

    context.route('**/*', static)
    page = context.new_page()
    page.set_default_timeout(8000)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(site)
    expect(page.locator('#demoBanner')).to_be_hidden()
    expect(page.locator('#orderLinks')).to_be_hidden()
    expect(page.locator('article')).to_have_count(50)
    expect(page.locator('#galleryGrid img')).to_have_count(8)
    photos = page.locator('img[src]').evaluate_all("""async images => {
        await Promise.all(images.map(img => { img.loading='eager'; return img.decode() }));
        return images.map(img => img.currentSrc);
    }""")
    assert len(set(photos)) == 51 and all(src.startswith(site + 'images/') for src in photos)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.click('#theme')
    page.fill('#search', 'KC-011')
    page.select_option('#s10', 'XL')
    page.locator('article .fav').click()
    page.locator('article .info button').click()
    expect(page.locator('#checkout')).to_be_hidden()
    expect(page.locator('#send')).to_have_text('Order on WhatsApp')
    expect(page.locator('#bagNote')).to_contain_text('Tap Send')
    link = urlparse(page.locator('#send').get_attribute('href'))
    assert (link.scheme, link.netloc, link.path) == ('https', 'wa.me', '/918791864043')
    msg = parse_qs(link.query)['text'][0]
    for part in ['KC-011 Pink Kurti', 'Size XL', 'Quantity 1', 'Delivery ₹49', 'Estimated Total ₹648']:
        assert part in msg, msg
    page.reload()
    page.click('#saved')
    expect(page.locator('article')).to_have_count(1)
    expect(page.locator('body.dark')).to_have_count(1)
    page.click('#bag')
    expect(page.locator('#total')).to_contain_text('₹648')
    page.click('#lines button')
    expect(page.locator('#send')).to_be_hidden()
    page.goto(site + 'admin.html')
    expect(page.locator('#access')).to_be_hidden()
    expect(page.locator('#gateNote')).to_contain_text('WhatsApp')
    assert not errors, errors
    context.close()
    print('PASS', width, 'px · Pages path, 51 images, theme, wishlist, bag, WhatsApp and admin state')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        for viewport in (390, 1366):
            check(browser, viewport)
        browser.close()
