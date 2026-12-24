<?php if ($page == 'resortPage') { ?>
    <div class="page-title-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="title-div">
            <div>
                <div class="icon-div"><i class="bi bi-buildings"></i></div>
            </div>
            <div class="text-div">
                <h3>Resorts</h3>
                <p>Create and manage your resort pages, including resort descriptions and destination information displayed on your website.</p>
            </div>
        </div>

        <div class="btn-div">
            <div class="search-div">
                <input type="text" onkeyup="_filtersResort(this.value);" placeholder="Search Resorts Here...">
                <i class="bi bi-search"></i>
            </div>
            <button class="btn" title="ADD NEW RESORT"
                onclick="sessionStorage.removeItem('useEachPageSession'); _getForm({page: 'editPagesForm', pageCategory: 'RESORT', url: portalMiddleWareUrl});">
                <i class="bi-plus-square"></i> ADD NEW RESORT
            </button>
        </div>
    </div>

    <div class="main-content-div" data-aos="fade-in" data-aos-duration="1500">
        <div class="tables-content-div">
            <div class="content-title">
                <div class="title">
                    <i class="bi bi-buildings"></i>
                    <p>Resorts</p>
                </div>
            </div>

            <div class="inner-table-content">
                <div class="fleet-wrapper" id="resortPageContent">
                    <script>_fetchResortData();</script>

                    <div class="content-loading-div">
                        <img src="<?php echo $websiteUrl ?>/all-images/images/spinner.gif" alt="Loading" />
                    </div>
                </div>

                <!-- Pagination -->
                <div id="resortContentPaginationControls" class="pagination-div"></div>
            </div>
        </div>
    </div>
<?php } ?>