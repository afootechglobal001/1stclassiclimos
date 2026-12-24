<?php if ($page == 'editPagesForm') { ?>
    <div class="pages-creation-panel" data-aos="fade-left" data-aos-duration="900">
        <div class="pages-content-div">
            <div class="title-div">
                <ul>
                    <?php if ($pageCategory == 'FLEET') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'FLEET', url: portalMiddleWareUrl});">PAGE CONTENT</li>
                        <li title="UPLOAD PICTURE" id="picturePage" onclick="_getActivePagesTab({divid:'picturePage', page: 'picturePage', pageCategory: 'FLEET', url: portalMiddleWareUrl});">UPLOAD PICTURE</li>
                        <li title="FREQUENTLY ASKED QUESTIONS" id="faqModalPage" onclick="_getActivePagesTab({divid:'faqModalPage', page: 'faqModalPage', pageCategory: 'FLEET', url: portalMiddleWareUrl});">FAQ</li>
                    <?php } ?>

                    <?php if ($pageCategory == 'WINE_TOUR') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'WINE_TOUR', url: portalMiddleWareUrl});">PAGE CONTENT</li>
                        <li title="UPLOAD PICTURE" id="picturePage" onclick="_getActivePagesTab({divid:'picturePage', page: 'picturePage', pageCategory: 'WINE_TOUR', url: portalMiddleWareUrl});">UPLOAD PICTURE</li>   
                        <li title="HOURLY RATE" id="houlyRatePage" onclick="_getActivePagesTab({divid:'houlyRatePage', page: 'houlyRatePage', pageCategory: 'WINE_TOUR', url: portalMiddleWareUrl});">HOURLY RATE</li>   
                        <li title="ADD RESORT" id="resortPage" onclick="_getActivePagesTab({divid:'resortPage', page: 'resortPage', pageCategory: 'WINE_TOUR', url: portalMiddleWareUrl});">ADD RESORT</li>  
                    <?php } ?>

                    <?php if ($pageCategory == 'PACKAGE_DEAL') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'PACKAGE_DEAL', url: portalMiddleWareUrl});">PAGE CONTENT</li> 
                        <li title="UPLOAD PICTURE" id="picturePage" onclick="_getActivePagesTab({divid:'picturePage', page: 'picturePage', pageCategory: 'PACKAGE_DEAL', url: portalMiddleWareUrl});">UPLOAD PICTURE</li>   
                        <li title="HOURLY RATE" id="houlyRatePage" onclick="_getActivePagesTab({divid:'houlyRatePage', page: 'houlyRatePage', pageCategory: 'PACKAGE_DEAL', url: portalMiddleWareUrl});">HOURLY RATE</li>   
                        <li title="ADD RESORT" id="resortPage" onclick="_getActivePagesTab({divid:'resortPage', page: 'resortPage', pageCategory: 'PACKAGE_DEAL', url: portalMiddleWareUrl});">ADD RESORT</li>  
                    <?php } ?>

                    <?php if ($pageCategory == 'AIRPORT_TRANSPORTATION') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">PAGE CONTENT</li> 
                        <li title="UPLOAD PICTURE" id="picturePage" onclick="_getActivePagesTab({divid:'picturePage', page: 'picturePage', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">UPLOAD PICTURE</li>   
                        <li title="FREQUENTLY ASKED QUESTIONS" id="faqModalPage" onclick="_getActivePagesTab({divid:'faqModalPage', page: 'faqModalPage', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">FAQ</li>
                        <li title="HOURLY RATE" id="houlyRatePage" onclick="_getActivePagesTab({divid:'houlyRatePage', page: 'houlyRatePage', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">HOURLY RATE</li> 
                        <li title="ADD AIRPORT" id="airportPage" onclick="_getActivePagesTab({divid:'airportPage', page: 'airportPage', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">ADD AIRPORT</li>  
                        <li title="AIRPORT TRANSFER RATE" id="airportTransferRatePage" onclick="_getActivePagesTab({divid:'airportTransferRatePage', page: 'airportTransferRatePage', pageCategory: 'AIRPORT_TRANSPORTATION', url: portalMiddleWareUrl});">AIRPORT TRANSFER RATE</li>
                    <?php } ?>

                    <?php if ($pageCategory == 'CHARTTER_SERVICES') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'CHARTTER_SERVICES', url: portalMiddleWareUrl});">PAGE CONTENT</li> 
                        <li title="UPLOAD PICTURE" id="picturePage" onclick="_getActivePagesTab({divid:'picturePage', page: 'picturePage', pageCategory: 'CHARTTER_SERVICES', url: portalMiddleWareUrl});">UPLOAD PICTURE</li>   
                        <li title="FREQUENTLY ASKED QUESTIONS" id="faqModalPage" onclick="_getActivePagesTab({divid:'faqModalPage', page: 'faqModalPage', pageCategory: 'CHARTTER_SERVICES', url: portalMiddleWareUrl});">FAQ</li>
                        <li title="HOURLY RATE" id="houlyRatePage" onclick="_getActivePagesTab({divid:'houlyRatePage', page: 'houlyRatePage', pageCategory: 'CHARTTER_SERVICES', url: portalMiddleWareUrl});">HOURLY RATE</li> 
                    <?php } ?>

                    <?php if ($pageCategory == 'RESORT') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'RESORT', url: portalMiddleWareUrl});">PAGE CONTENT</li> 
                    <?php } ?>

                    <?php if ($pageCategory == 'AIRPORT') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'AIRPORT', url: portalMiddleWareUrl});">PAGE CONTENT</li> 
                    <?php } ?>

                    <?php if ($pageCategory == 'BLOG') { ?>
                        <li class="active-li" title="PAGE CONTENT" id="pageContent" onclick="_getActivePagesTab({divid: 'pageContent', page: 'pageContent', pageCategory: 'BLOG', url: portalMiddleWareUrl});">PAGE CONTENT</li> 
                        <li title="UPLOAD PICTURE" id="picturePage" onclick="_getActivePagesTab({divid:'picturePage', page: 'picturePage', pageCategory: 'BLOG', url: portalMiddleWareUrl});">UPLOAD PICTURE</li>
                    <?php } ?>
                </ul>

                <div class="btn-div">
                    <button class="btn" title="Close" onclick="_alertClose(<?php echo $modalLayer ?>);">
                        <i class="bi bi-x-lg"></i> Close
                    </button>
                </div>
            </div>

            <div class="pages-back-div">
                <div id="getPagesDetails">
                    <?php
                        $page = 'pageContent';
                        include 'page-details.php';
                    ?>
                </div>
            </div>
        </div>
    </div>
<?php } ?>