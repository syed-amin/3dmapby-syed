# Virtual Store by Syed
Real 3D virtual retail store (Three.js) — full-screen light-grey room you drag to look around:
clothing rail with side-profile garments that rotate front and pop on hover, yellow-wood shoe and
bag shelf walls, caps pegboard, framed shoe poster and creator photo board on the wall.
Bottom pill nav (Store / Clothing / Caps / Bags / Shoes) dollies the camera to each wall;
clicking a product slides in a white card with sizes, Add to Cart turns green with fly-to-cart
animation, cart drawer with COD/bKash checkout. Product photos are real Unsplash images with
runtime background cut-out so items hang/sit in the room without photo rectangles.
Created by Syed Amin Hussain.


v3: bigger products, limited camera pitch, 51 products, brand tags, realistic showcase shelves/spotlights, stronger animation.

v4: creator frame left of SYED wall logo; decor (arch panel, moulding, rug, plants, mannequins,
display table, pendant lights); clean framed product showcase boxes (no messy cut-out edges);
hover nearly still, click rotates/moves/zooms product + large bordered product modal;
mouse-wheel smooth camera zoom (clamped).

## v5 fix
- Root cause of black canvas: THREE.CapsuleGeometry does not exist in r128 and the guard used `new`, throwing in decor() before nav binding/animate. Fixed guard, wrapped build sections in try/catch, light clear colour, early resize+first frame, fallback product grid if THREE/WebGL unavailable.


v6: hover does not move screen (drag/category only), clean borderless product images, medium product card, static creator frame above rail, foreground mannequins/table/poster removed so products are not occluded.
