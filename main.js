$('#sort').sortable();

// $(function(){
//     $('#acordion').accordion();
// });

$(function(){
    $('#acordion').accordion({
        collapsible:true
    });
});

// $('#tabs').tabs();

$(function(){
    $('#tabs').tabs({
        collapsible:true
    });
});

$(function(){
    $('#resizableBox').resizable()
})

$(function(){
    $('#draggable').draggable();
    $('#droppable').droppable({
        drop:function(){
            $(this).html("Dropped");
            $(this).css("background-color", "red");
        }
    })
})

$(function(){
    $('#datepicker').datepicker();
})