<?php if ($page == 'airportsPage') { ?>
    <div class="page-title-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="title-div">
            <div>
                <div class="icon-div"><i class="bi bi-airplane"></i></div>
            </div>
            <div class="text-div">
                <h3>Airports</h3>
                <p>Create and manage your airport pages, including airport descriptions, locations, and contact information displayed on your website.</p>
            </div>
        </div>

        <div class="btn-div">
            <div class="search-div">
                <input type="text" onkeyup="_filtersAirports(this.value);" placeholder="Search Airports Here...">
                <i class="bi bi-search"></i>
            </div>
            <button class="btn" title="ADD NEW AIRPORT"
                onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'AIRPORT', url: portalMiddleWareUrl});">
                <i class="bi-plus-square"></i> ADD NEW AIRPORT
            </button>
        </div>
    </div>

    <div class="main-content-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="tables-content-div">
            <div class="content-title">
                <div class="title">
                    <i class="bi bi-airplane"></i>
                    <p>Airports</p>
                </div>
            </div>

            <div class="inner-table-content">
                <div class="fleet-wrapper" id="airportsPageContent">
                    <script>_fetchAirportsData();</script>

                    <div class="content-loading-div">
                        <img src="<?php echo $websiteUrl ?>/all-images/images/spinner.gif" alt="Loading" />
                    </div>
                </div>

                <!-- Pagination -->
                <div id="airportsContentPaginationControls" class="pagination-div"></div>
            </div>
        </div>
    </div>
<?php } ?>