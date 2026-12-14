from playwright.sync_api import sync_playwright
from pathlib import Path
import mimetypes
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':1440,'height':900},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  path=root/(r.request.url.split('https://bangunpro.example/')[1].split('?')[0] or 'index.html');r.fulfill(status=200,body=path.read_bytes(),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream') if path.is_file() else r.fulfill(status=404,body='Not found')
 page.route('https://bangunpro.example/**',serve);page.route('https://cdn.jsdelivr.net/**',lambda r:r.abort());page.goto('https://bangunpro.example/');page.wait_for_selector('#plan');page.locator('[data-page="architecture"]').click();page.wait_for_selector('#arch3d canvas');assert page.locator('#archElevation polygon').count()>0
 page.locator('[data-arch="level"]').first.click();page.locator('dialog [name="height"]').fill('3.4');page.locator('dialog [name="adjust"]').check();page.locator('dialog button[type="submit"]').click();assert '3,4 m' in page.locator('main').inner_text()
 page.locator('[data-arch="add"]').click();page.locator('dialog [name="name"]').fill('Kolom uji');page.locator('dialog button[type="submit"]').click();assert 'Kolom uji' in page.locator('main').inner_text()
 page.locator('#archSide').select_option('left');assert 'Kiri' in page.locator('#archElevation').inner_text();page.locator('[name="facade"]').select_option('sage');page.locator('[data-arch-form="facade"] button').click();assert page.locator('[name="facade"]').input_value()=='sage'
 page.reload();page.locator('[data-page="architecture"]').click();assert 'Kolom uji' in page.locator('main').inner_text();page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');page.screenshot(path='/tmp/BangunPro-v22-mobile.png',full_page=True);page.set_viewport_size({'width':1440,'height':900});page.screenshot(path='/tmp/BangunPro-v22-desktop.png',full_page=True);assert not errors,errors;print('PASS: browser desktop/mobile viewport, level, add element, elevation, facade, reload; Canvas fallback; no page errors');b.close()
