"""Run against a local demo only. Creates one test order per viewport."""
import os
import shutil
import sys
import json
import urllib.request
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

port = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
url = f'http://127.0.0.1:{port}/'
assert json.load(urllib.request.urlopen(url+'api/shop'))['demo']
pictures = os.getenv('KC_TEST_PHOTOS_DIR')


def photo(route):
    if pictures:
        image = Path(pictures)/(urlparse(route.request.url).path.split('/')[2]+'.jpg')
        if image.is_file():
            return route.fulfill(path=image)
    return route.abort()


def check(browser,width):
    context=browser.new_context(reduced_motion='reduce',viewport={'width':width,'height':850},is_mobile=width<700,has_touch=width<700)
    context.route('https://images.pexels.com/**',photo)
    page=context.new_page()
    admin=context.new_page()
    errors=[]
    for tab in [page,admin]:
        tab.on('pageerror',lambda e:errors.append(str(e)))
        tab.set_default_timeout(8000)
    admin.goto(url+'admin.html')
    admin.wait_for_selector('#stockTab')
    initial_count=int(admin.locator('#placed').inner_text())
    page.bring_to_front()
    page.goto(url)
    page.wait_for_selector('#tryDemo')
    expect(page.locator('article')).to_have_count(50)
    expect(page.locator('#galleryGrid img')).to_have_count(8)
    page.click('#theme')
    assert page.locator('body.dark').count()==1
    page.fill('#search','Kurtis')
    expect(page.locator('article')).to_have_count(10)
    page.fill('#search','KC-011')
    page.select_option('#s10','XL')
    page.locator('article .info button').click()
    expect(page.locator('#total')).to_contain_text('₹648')
    assert 'wa.me/918791864043' in page.locator('#send').get_attribute('href')
    page.click('#checkout')
    page.click('#demoLogin')
    page.wait_for_selector('#place')
    page.fill('[name=pin]','123')
    page.click('#place')
    assert page.locator('[name=pin]').evaluate('el=>!el.validity.valid')
    page.fill('[name=pin]','302001')
    page.click('#place')
    order=page.locator('.receipt strong').inner_text()
    page.click('#follow')
    expect(page.locator('.history')).to_contain_text('Pink Kurti · XL')
    admin.bring_to_front()
    form=admin.locator('[data-order="'+order+'"]')
    form.wait_for(timeout=22000)
    assert int(admin.locator('#placed').inner_text())==initial_count+1
    form.locator('button').click()
    form.get_by_placeholder('Courier & tracking number').fill('Demo courier KC TEST')
    form.locator('button').click()
    form.get_by_text('Mark delivered').wait_for()
    page.bring_to_front()
    page.click('#reload')
    expect(page.locator('.history')).to_contain_text('Demo courier KC TEST')
    admin.bring_to_front()
    form.locator('button').click()
    expect(admin.locator('.ticket').filter(has_text=order)).to_contain_text('Delivered')
    admin.click('#stockTab')
    admin.fill('#query','KC-011')
    admin.locator('[name="M"]').fill('12')
    admin.get_by_text('Save stock',exact=True).click()
    expect(admin.locator('#message')).to_contain_text('stock saved')
    for tab in [admin,page]:
        assert tab.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    context.close()
    print('PASS',width,'px · sign in, bag, PIN check, COD, admin refresh, fulfilment, tracking, stock')


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w in (390,1366):
        check(browser,w)
    browser.close()
