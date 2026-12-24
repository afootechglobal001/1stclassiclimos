<?php if ($page == 'chartterServicesPage') { ?>
    <div class="page-title-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="title-div">
            <div>
                <div class="icon-div"><i class="bi bi-bus-front"></i></div>
            </div>
            <div class="text-div">
                <h3>Charter Services</h3>
                <p>Create and manage your charter service pages, including private flights, destinations, and travel information displayed on your website.</p>
            </div>
        </div>

        <div class="btn-div">
            <div class="search-div">
                <input type="text" onkeyup="_filtersCharterServices(this.value);" placeholder="Search Charter Services Here...">
                <i class="bi bi-search"></i>
            </div>
            <button class="btn" title="ADD NEW CHARTER SERVICE"
                onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'CHARTTER_SERVICES', url: portalMiddleWareUrl});">
                <i class="bi-plus-square"></i> ADD NEW CHARTER SERVICE
            </button>
        </div>
    </div>

    <div class="main-content-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="tables-content-div">
            <div class="content-title">
                <div class="title">
                    <i class="bi bi-bus-front"></i>
                    <p>Charter Services</p>
                </div>
            </div>

            <div class="inner-table-content">
                <div class="fleet-wrapper" id="charterServicesPageContent">
                    <script>_fetchCharterServicesData();</script>

                    <div class="content-loading-div">
                        <img src="<?php echo $websiteUrl ?>/all-images/images/spinner.gif" alt="Loading" />
                    </div>
                </div>

                <!-- Pagination -->
                <div id="charterServicesContentPaginationControls" class="pagination-div"></div>
            </div>
        </div>
    </div>
<?php } ?>