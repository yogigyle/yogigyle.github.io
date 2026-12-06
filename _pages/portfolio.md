---
title: Portfolio
layout: landing
description: Moments of stillness captured
image: assets/images/main_portfolio.webp
nav-menu: true
---

<!-- Main -->
<main class="main-content">

<!-- One 
<section id="one">
	<div class="inner">
		<header class="major">
			<h2>Sed amet aliquam</h2>
		</header>
		<p>Nullam et orci eu lorem consequat tincidunt vivamus et sagittis magna sed nunc rhoncus condimentum sem. In efficitur ligula tate urna. Maecenas massa vel lacinia pellentesque lorem ipsum dolor. Nullam et orci eu lorem consequat tincidunt. Vivamus et sagittis libero. Nullam et orci eu lorem consequat tincidunt vivamus et sagittis magna sed nunc rhoncus condimentum sem. In efficitur ligula tate urna.</p>
	</div>
</section> -->

<!-- One -->
<section id="one">
	<div class="inner">

<!-- Two -->
<section id="two">
	<!-- <span class="image fit"><img src="{% link assets/images/main_banner.webp %}" alt="" /></span> -->
	<div class="box alt">
		<div class="row 100% uniform">
			<!-- Start ROW 1 -->
			<div class="4u"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 1 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="1"><img src="{% link assets/images/portfolio_2430.webp %}" alt="" /></button></span></div>
			<div class="4u"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 2 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="2"><img src="{% link assets/images/portfolio_2266.webp %}" alt="" /></button></span></div>
			<div class="4u$"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 3 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="3"><img src="{% link assets/images/portfolio_2367.webp %}" alt="" /></button></span></div>
			<!-- Break ROW 2 -->
			<div class="4u"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 4 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="4"><img src="{% link assets/images/portfolio_1180.webp %}" alt="" /></button></span></div>
			<div class="4u"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 5 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="5"><img src="{% link assets/images/portfolio_1160.webp %}" alt="" /></button></span></div>
			<div class="4u$"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 6 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="6"><img src="{% link assets/images/portfolio_1156.webp %}" alt="" /></button></span></div>
			<!-- Break ROW 3 -->
			<div class="4u"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 7 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="7"><img src="{% link assets/images/portfolio_6186.webp %}" alt="" /></button></span></div>
			<div class="4u"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 8 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="8"><img src="{% link assets/images/portfolio_6200.webp %}" alt="" /></button></span></div>
			<div class="4u$"><span class="image fit hover-img"><button type="button" class="gallery-thumbnail" aria-label="Open image 9 of 9" aria-haspopup="dialog" aria-controls="slideModal" data-slide="9"><img src="{% link assets/images/portfolio_6226.webp %}" alt="" /></button></span></div>
		</div>
	</div>
</section>

<!-- The Modal/Lightbox -->
<dialog id="slideModal" class="slide-modal" aria-label="Portfolio image gallery">
	<!-- The Close button -->
	<button type="button" class="close" aria-label="Close" autofocus></button>
	<!-- Modal content -->
	<div class="modal-content">
		<!-- The slides\images -->
		<!-- Start ROW 1 -->
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_2430.webp %}" alt="" />
		</div>
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_2266.webp %}" alt="" />
		</div>
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_2367.webp %}" alt="" />
		</div>
		<!-- Break ROW 2 -->
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_1180.webp %}" alt="" />
		</div>
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_1160.webp %}" alt="" />
		</div>
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_1156.webp %}" alt="" />
		</div>
		<!-- Break ROW 3 -->
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_6186.webp %}" alt="" />
		</div>
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_6200.webp %}" alt="" />
		</div>
		<div class="mySlides" hidden>
			<img class="popImage" src="{% link assets/images/portfolio_6226.webp %}" alt="" />
		</div>
		<!-- Next/previous controls -->
		<button type="button" class="prevslide" aria-label="Previous image">&#10094;</button>
		<button type="button" class="nextslide" aria-label="Next image">&#10095;</button>
		<p class="gallery-position" role="status"></p>
	</div>
</dialog>

	</div>
</section>
</main>

<!-- Calling the JavaScript code -->
<script src="{{ '/assets/js/gallery.js' | relative_url }}"></script>
