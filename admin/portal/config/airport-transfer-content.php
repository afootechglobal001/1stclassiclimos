<?php if ($page == 'airportTransportPage') { ?>
    <div class="page-title-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="title-div">
            <div>
                <div class="icon-div"><i class="bi bi-airplane"></i></div>
            </div>
            <div class="text-div">
                <h3>Airport Transfer</h3>
                <p>Create and manage your airport transfer pages, including service information, destinations, and pickup and drop-off details displayed on your website.</p>
            </div>
        </div>

        <div class="btn-div">
            <div class="search-div">
                <input type="text" onkeyup="_filtersAirportTransportation(this.value);" placeholder="Search Airport Transfer Here...">
                <i class="bi bi-search"></i>
            </div>
            <button class="btn" title="ADD NEW AIRPORT TRANSFER"
                onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">
                <i class="bi-plus-square"></i> ADD NEW AIRPORT TRANSFER
            </button>
        </div>
    </div>

    <div class="main-content-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="tables-content-div">
            <div class="content-title">
                <div class="title">
                    <i class="bi bi-airplane"></i>
                    <p>Airport Transfer</p>
                </div>
            </div>

            <div class="inner-table-content">
                <div class="fleet-wrapper" id="airportTransferPageContent">
                    <script>_fetchAirportTransferData();</script>

                    <div class="content-loading-div">
                        <img src="<?php echo $websiteUrl ?>/all-images/images/spinner.gif" alt="Loading" />
                    </div>
                </div>

                <!-- Pagination -->
                <div id="airportTransferContentPaginationControls" class="pagination-div"></div>
            </div>
        </div>
    </div>
<?php } ?>